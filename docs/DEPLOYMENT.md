# 배포

호스트는 **Vercel** 을 전제로 합니다(`vercel.json` 이 들어 있습니다).
다른 곳에 올려도 되지만, 아래 "다른 호스트로 옮길 때" 를 반드시 읽으세요.

## 배포 전

```bash
npm run verify                        # 통과하지 못하면 배포하지 않는다
npm audit --omit=dev --audit-level=high
npm run build && npm run preview      # 콘솔에 CSP 위반이 없어야 한다
```

레이아웃을 건드렸다면 눈이 아니라 측정으로 확인합니다(preview 가 떠 있는 상태에서).

```bash
python scripts/screenshot.py          # .shots/ 에 12장, 가로 넘침이 있으면 종료 코드 1
```

## Vercel 배포

### 처음 한 번

```bash
npm i -g vercel        # 이미 설치되어 있으면 생략
vercel login
vercel link            # 프로젝트 연결
```

### 배포

```bash
vercel --prod
```

빌드 설정은 Vercel 이 자동으로 알아냅니다(Vite 감지). 수동으로 넣어야 한다면:

| 항목             | 값              |
| ---------------- | --------------- |
| Framework Preset | Vite            |
| Build Command    | `npm run build` |
| Output Directory | `dist`          |
| Install Command  | `npm install`   |
| Node.js Version  | 20 이상         |

### 로그인 없이 미리 보여 주기

```bash
vercel deploy --temporary --yes
```

인증 없이 60분짜리 임시 URL 이 나옵니다. 운영진에게 결과를 먼저 보여 줄 때 유용합니다.
계속 쓰려면 출력에 같이 나오는 `claimUrl` 로 소유권을 가져가면 됩니다.

## `vercel.json` 이 하는 일

| 설정                              | 왜 필요한가                                                                                                      |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `rewrites` → `/index.html`        | **이게 없으면 `/about` 을 직접 열었을 때 404 가 납니다.** 메인에서 메뉴를 눌러 들어가면 멀쩡해서 발견이 늦습니다 |
| `Content-Security-Policy`         | `src/lib/csp.ts` 와 **글자까지 같아야** 합니다(테스트가 확인)                                                    |
| `X-Content-Type-Options: nosniff` | 응답 타입 추측 방지                                                                                              |
| `X-Frame-Options: DENY`           | 클릭재킹 방지 (CSP `frame-ancestors` 와 이중으로)                                                                |
| `Referrer-Policy`                 | 외부로 나갈 때 전체 경로를 보내지 않음                                                                           |
| `Permissions-Policy`              | 카메라·마이크·위치 권한을 전부 끔                                                                                |
| `/images/*` 캐시 1년              | 사진은 바뀌면 파일명을 바꾸는 전제. **같은 이름으로 덮어쓰면 방문자에게는 1년간 옛 사진이 보입니다**             |

> 사진을 교체할 때는 파일명을 바꾸고 `src/content/` 의 경로도 함께 고치는 쪽이 안전합니다.

## 배포 후 확인

```bash
curl -sI https://<배포주소>/ | grep -i -E 'content-security|x-frame|referrer|permissions'
```

브라우저에서:

1. `/about`, `/seasons`, `/contents` 를 **주소창에 직접 입력**해서 연다 → 404 가 나오면 rewrite 문제
2. 개발자 도구 콘솔에 CSP 위반이 없는지 본다 → 서체가 막히면 한글이 시스템 고딕으로 보입니다
3. 한글이 Pretendard 로, 영문 제목이 Fraunces(세리프)로 보이는지 확인
4. 모바일 폭에서 하단 CTA 바가 뜨고, 마지막 줄을 가리지 않는지 확인
5. APPLY / QUESTION 버튼이 각각 구글 폼 / 오픈채팅으로 열리는지 확인
   (버튼이 아니라 점선 밑줄 글자로 보이면 주소가 허용 목록 밖입니다 — `docs/SECURITY.md`)

## 다른 호스트로 옮길 때

| 호스트           | 해야 할 일                                                                                                                                      |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Netlify          | `_redirects` 에 `/* /index.html 200`, `netlify.toml` 에 같은 보안 헤더                                                                          |
| GitHub Pages     | SPA rewrite 를 지원하지 않습니다. `404.html` 트릭을 쓰거나 `HashRouter` 로 바꿔야 합니다. 응답 헤더도 못 넣으므로 meta CSP 에만 의존하게 됩니다 |
| Cloudflare Pages | `_redirects` + `_headers` 에 동일 설정                                                                                                          |
| 자체 서버(nginx) | `try_files $uri /index.html;` + `add_header` 로 보안 헤더                                                                                       |

어느 경우든 **CSP 를 두 곳(코드와 호스트 설정)에 같은 값으로 두는 구조는 유지**하세요.
한쪽만 고치면 "로컬에서는 되는데 배포하면 막히는" 버그가 되고, 원인을 찾는 데 가장 오래 걸립니다.

## 환경 변수

현재 없습니다. 추가한다면 **빌드 시점에 번들로 박힙니다** — 호스트 대시보드에서 값만 바꾸고
재배포하지 않으면 사이트는 그대로입니다. (`docs/SECURITY.md` 의 "환경 변수")
