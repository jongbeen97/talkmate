"""로컬에서 돌고 있는 사이트를 실제 뷰포트 크기로 찍고, 가로 넘침을 측정한다.

사용법:
    npm run build && npm run preview     # 다른 터미널에서 (4173 포트)
    python scripts/screenshot.py         # 기본: http://localhost:4173

왜 CDP 를 쓰는가
    `chrome --headless --window-size=390,2600 --screenshot` 은 390px 뷰포트를 만들지 못한다.
    창에는 플랫폼 최소 너비(윈도우 약 500px)가 있어서, 결과 이미지는 500px 로 그린 화면을
    390px 로 자른 것이 된다. 오른쪽이 잘린 것처럼 보여서 있지도 않은 레이아웃 버그를 쫓게 된다.
    높이도 창 높이에서 잘려 긴 페이지의 아래쪽이 통째로 사라진다.

그래서 Emulation.setDeviceMetricsOverride + Page.captureScreenshot(captureBeyondViewport=true)
를 쓴다. 넘침이 발견되면 종료 코드 1 로 끝난다 — "확인했다"가 주장이 아니라 사실이 되도록.
"""

from __future__ import annotations

import asyncio
import base64
import json
import os
import shutil
import socket
import subprocess
import sys
import tempfile
import time
import urllib.request
from pathlib import Path

try:
    import websockets
except ImportError:  # pragma: no cover
    print('websockets 패키지가 필요합니다:  pip install websockets')
    raise SystemExit(2) from None

BASE_URL = os.environ.get('TALKMATE_URL', 'http://localhost:4173')
ROUTES = [('home', '/'), ('about', '/about'), ('seasons', '/seasons'), ('contents', '/contents')]
VIEWPORTS = [('390', 390, 844), ('768', 768, 1024), ('1440', 1440, 900)]
SHOTS_DIR = Path(__file__).resolve().parent.parent / '.shots'

# 가로 넘침을 재는 스크립트. overflow-x 가 auto/scroll 인 요소의 자손은 건너뛴다
# (가로 스크롤러는 정상이다). hidden 은 건너뛰지 않는다 — 장식용으로 잘라 낸 도형이
# hidden 이라 그것까지 스크롤러 취급하면 진짜 문제가 묻힌다.
MEASURE_JS = r"""
(() => {
  const docEl = document.documentElement;
  const pageOverflow = docEl.scrollWidth - docEl.clientWidth;
  const limit = docEl.clientWidth;
  const offenders = [];
  const scrollers = new Set();

  for (const el of document.querySelectorAll('*')) {
    const style = getComputedStyle(el);
    if (style.overflowX === 'auto' || style.overflowX === 'scroll') scrollers.add(el);
  }
  const insideScroller = (el) => {
    for (let node = el.parentElement; node; node = node.parentElement) {
      if (scrollers.has(node)) return true;
    }
    return false;
  };

  for (const el of document.querySelectorAll('body *')) {
    if (insideScroller(el)) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) continue;
    const right = Math.round(rect.right);
    if (right > limit + 1) {
      offenders.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className && el.className.toString ? el.className.toString() : '').slice(0, 60),
        right,
        limit,
      });
    }
  }
  return JSON.stringify({ pageOverflow, offenders: offenders.slice(0, 12) });
})()
"""

SCROLL_THROUGH_JS = r"""
(async () => {
  // loading="lazy" 사진은 화면 근처에 와야 불러온다. 전체 페이지 캡처는 스크롤 없이
  // 한 번에 그리므로, 그대로 찍으면 아래쪽 사진이 단색 네모로 남는다.
  //
  // img.decode() 로는 해결되지 않는다 — 아직 요청조차 시작하지 않은 lazy 이미지에
  // decode() 를 걸면 그대로 대기하다 타임아웃된다. loading 을 eager 로 바꿔
  // 로딩을 강제한 뒤 onload 를 기다려야 한다.
  for (const img of document.images) {
    img.loading = 'eager';
  }

  const step = Math.round(window.innerHeight * 0.8);
  const total = document.documentElement.scrollHeight;
  for (let y = 0; y < total; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 60));
  }
  window.scrollTo(0, 0);

  await Promise.race([
    Promise.all(
      [...document.images].map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((r) => {
              img.addEventListener('load', r, { once: true });
              img.addEventListener('error', r, { once: true });
            }),
      ),
    ),
    new Promise((r) => setTimeout(r, 8000)),
  ]);

  await new Promise((r) => setTimeout(r, 200));
  // 아직 비어 있는 사진이 있으면 캡처 결과를 믿을 수 없으므로 개수를 돌려준다.
  return [...document.images].filter((img) => img.naturalWidth === 0).length;
})()
"""


def find_chrome() -> str:
    candidates = [
        shutil.which('chrome'),
        shutil.which('google-chrome'),
        r'C:\Program Files\Google\Chrome\Application\chrome.exe',
        r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/usr/bin/google-chrome',
    ]
    for candidate in candidates:
        if candidate and Path(candidate).exists():
            return candidate
    raise SystemExit('Chrome 실행 파일을 찾지 못했습니다.')


def free_port() -> int:
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        return int(sock.getsockname()[1])


def ws_url(port: int, timeout: float = 20.0) -> str:
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(f'http://127.0.0.1:{port}/json/version', timeout=1) as res:
                return str(json.load(res)['webSocketDebuggerUrl'])
        except Exception:
            time.sleep(0.3)
    raise SystemExit('CDP 엔드포인트가 열리지 않았습니다.')


async def capture() -> int:
    SHOTS_DIR.mkdir(exist_ok=True)
    port = free_port()
    profile = Path(tempfile.gettempdir()) / f'chrome-cdp-talkmate-{port}'
    process = subprocess.Popen(
        [
            find_chrome(),
            '--headless=new',
            '--disable-gpu',
            '--hide-scrollbars',
            '--no-first-run',
            '--no-default-browser-check',
            f'--remote-debugging-port={port}',
            f'--user-data-dir={profile}',
            'about:blank',
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    failures: list[str] = []
    try:
        endpoint = ws_url(port)
        async with websockets.connect(endpoint, max_size=200 * 1024 * 1024) as browser:
            counter = 0

            async def send(method: str, params: dict | None = None, session: str | None = None):
                nonlocal counter
                counter += 1
                message: dict = {'id': counter, 'method': method, 'params': params or {}}
                if session:
                    message['sessionId'] = session
                await browser.send(json.dumps(message))
                while True:
                    reply = json.loads(await browser.recv())
                    if reply.get('id') == counter:
                        return reply.get('result', {})

            target = await send('Target.createTarget', {'url': 'about:blank'})
            attached = await send(
                'Target.attachToTarget', {'targetId': target['targetId'], 'flatten': True}
            )
            session = attached['sessionId']
            await send('Page.enable', {}, session)
            await send('Runtime.enable', {}, session)

            for label, width, height in VIEWPORTS:
                await send(
                    'Emulation.setDeviceMetricsOverride',
                    {
                        'width': width,
                        'height': height,
                        'deviceScaleFactor': 1,
                        'mobile': width < 700,
                    },
                    session,
                )
                for name, route in ROUTES:
                    await send('Page.navigate', {'url': f'{BASE_URL}{route}'}, session)
                    await asyncio.sleep(1.6)
                    await send(
                        'Runtime.evaluate',
                        {'expression': 'document.fonts.ready', 'awaitPromise': True},
                        session,
                    )
                    # 아래까지 한 번 훑어 내려가며 lazy 로딩 사진을 전부 불러온다.
                    # 이걸 건너뛰면 화면 밖 사진이 '검은 네모'로 찍혀서
                    # 있지도 않은 이미지 버그를 쫓게 된다.
                    loaded = await send(
                        'Runtime.evaluate',
                        {
                            'expression': SCROLL_THROUGH_JS,
                            'awaitPromise': True,
                            'returnByValue': True,
                        },
                        session,
                    )
                    empty_images = loaded.get('result', {}).get('value', 0)
                    if empty_images:
                        failures.append(f'{name}@{label}: 사진 {empty_images}장이 로드되지 않음')

                    measured = await send(
                        'Runtime.evaluate',
                        {'expression': MEASURE_JS, 'returnByValue': True},
                        session,
                    )
                    report = json.loads(measured['result']['value'])
                    status = 'OK'
                    if report['pageOverflow'] > 1 or report['offenders']:
                        status = 'OVERFLOW'
                        failures.append(f'{name}@{label}: {json.dumps(report, ensure_ascii=False)}')

                    shot = await send(
                        'Page.captureScreenshot',
                        {'format': 'png', 'captureBeyondViewport': True},
                        session,
                    )
                    out = SHOTS_DIR / f'{name}-{label}.png'
                    out.write_bytes(base64.b64decode(shot['data']))
                    print(f'  {out.name:<22} {status}  (가로 넘침 {report["pageOverflow"]}px)')
    finally:
        process.terminate()
        shutil.rmtree(profile, ignore_errors=True)

    if failures:
        print('\n가로 넘침이 발견되었습니다:')
        for failure in failures:
            print(' -', failure)
        return 1

    print('\n모든 뷰포트에서 가로 넘침 없음.')
    return 0


if __name__ == '__main__':
    print(f'대상: {BASE_URL}')
    sys.exit(asyncio.run(capture()))
