"""리뷰에서 지적된 좌표·정렬을 숫자로 확인한다(일회성 점검).

사용법: npm run dev 가 떠 있는 상태에서
    python scripts/measure.py
"""

from __future__ import annotations

import asyncio
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from screenshot import find_chrome, free_port, ws_url  # noqa: E402

import shutil  # noqa: E402
import subprocess  # noqa: E402
import tempfile  # noqa: E402

import websockets  # noqa: E402

BASE = 'http://localhost:5173'

CHECKS: list[tuple[str, str, str]] = [
    (
        'contents',
        '/contents',
        r"""
(() => {
  const out = {};
  const items = [...document.querySelectorAll('[id="expressions"] ul li')];
  out.pastCards = items.map((el) => {
    const b = el.getBoundingClientRect();
    return { l: Math.round(b.left), r: Math.round(b.right), t: Math.round(b.top), b: Math.round(b.bottom) };
  });
  const panels = [...document.querySelectorAll('[id="attendance"] ul')].length;
  const boards = [...document.querySelectorAll('[id="attendance"] div')]
    .filter((el) => getComputedStyle(el).borderRadius !== '0px' && el.clientHeight > 200)
    .map((el) => {
      const b = el.getBoundingClientRect();
      return { l: Math.round(b.left), r: Math.round(b.right), b: Math.round(b.bottom) };
    });
  out.attendancePanels = boards.slice(0, 2);
  out.boardCount = panels;
  const img = document.querySelector('img[src*="expression-scrabble"]');
  out.expressionImage = img ? { natural: img.naturalWidth, complete: img.complete } : null;
  return JSON.stringify(out);
})()
""",
    ),
    (
        'home',
        '/',
        r"""
(() => {
  const img = document.querySelector('img[src*="merit-real-communication"]');
  const imgs = [...document.images].map((i) => ({ src: i.src.split('/').pop(), w: i.naturalWidth }));
  return JSON.stringify({
    merit: img ? { natural: img.naturalWidth, complete: img.complete } : null,
    broken: imgs.filter((i) => i.w === 0),
    total: imgs.length,
  });
})()
""",
    ),
]


async def main() -> int:
    port = free_port()
    profile = Path(tempfile.gettempdir()) / f'chrome-measure-{port}'
    proc = subprocess.Popen(
        [
            find_chrome(),
            '--headless=new',
            '--disable-gpu',
            '--hide-scrollbars',
            f'--remote-debugging-port={port}',
            f'--user-data-dir={profile}',
            'about:blank',
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    try:
        async with websockets.connect(ws_url(port), max_size=50 * 1024 * 1024) as browser:
            counter = 0

            async def send(method, params=None, session=None):
                nonlocal counter
                counter += 1
                msg = {'id': counter, 'method': method, 'params': params or {}}
                if session:
                    msg['sessionId'] = session
                await browser.send(json.dumps(msg))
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
            await send(
                'Emulation.setDeviceMetricsOverride',
                {'width': 1440, 'height': 900, 'deviceScaleFactor': 1, 'mobile': False},
                session,
            )

            for name, route, expr in CHECKS:
                await send('Page.navigate', {'url': BASE + route}, session)
                await asyncio.sleep(2.0)
                await send(
                    'Runtime.evaluate',
                    {
                        'expression': (
                            '(async()=>{const s=Math.round(innerHeight*0.8);'
                            'for(let y=0;y<document.documentElement.scrollHeight;y+=s)'
                            '{scrollTo(0,y);await new Promise(r=>setTimeout(r,80));}'
                            'scrollTo(0,0);'
                            'const p=[...document.images].filter(i=>!i.complete);'
                            'await Promise.race([Promise.all(p.map(i=>i.decode().catch(()=>0))),'
                            'new Promise(r=>setTimeout(r,5000))]);'
                            'return 1})()'
                        ),
                        'awaitPromise': True,
                    },
                    session,
                )
                res = await send(
                    'Runtime.evaluate', {'expression': expr, 'returnByValue': True}, session
                )
                print(f'### {name}')
                print(json.dumps(json.loads(res['result']['value']), ensure_ascii=False, indent=1))
    finally:
        proc.terminate()
        shutil.rmtree(profile, ignore_errors=True)
    return 0


if __name__ == '__main__':
    sys.exit(asyncio.run(main()))
