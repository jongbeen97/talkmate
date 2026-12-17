---
description: 전체 게이트를 돌리고 실패한 항목을 실제 출력과 함께 보고한다
---

`npm run verify` 를 실행하세요. 이 명령은 다음을 순서대로 돌립니다.

1. `format:check` — 코드 모양
2. `lint` — 규칙 위반 (경고도 실패로 취급)
3. `typecheck` — 타입
4. `test` — 테스트
5. `build` — 실제 빌드

실패하면 **어느 단계에서, 어떤 파일의 몇 번째 줄이, 왜** 실패했는지 실제 출력 그대로 보고하고
고치세요. 고친 뒤 다시 전체를 돌립니다.

통과하면 아래 숫자를 함께 보고하세요(추측하지 말고 출력에서 읽을 것).

- 통과한 테스트 수
- `dist/` 의 JS / CSS 크기(gzip 포함)

레이아웃이나 스타일을 건드렸다면 여기서 멈추지 말고 측정까지 하세요.

```bash
npm run build && npm run preview   # 별도 터미널
python scripts/screenshot.py
```

가로 넘침이 보고되면 `docs/ARCHITECTURE.md` 가 아니라 해당 섹션의 `.module.css` 를 고치고,
같은 측정을 다시 돌려 **고치기 전후 숫자를 함께** 보고하세요.
