import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'coverage', '.shots', '.imgwork'] },

  // ── 애플리케이션 코드 ────────────────────────────────────────────────
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.strictTypeChecked,
      jsxA11y.flatConfigs.recommended,
    ],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
      parserOptions: {
        project: ['./tsconfig.app.json', './tsconfig.node.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // ── 보안: 위험한 패턴은 이유와 함께 금지한다 ──────────────────────
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
          message:
            'dangerouslySetInnerHTML 은 XSS 통로입니다. 이 사이트는 외부 입력을 렌더링하지 않으므로 필요하지 않습니다. docs/SECURITY.md 참고.',
        },
        {
          selector: "MemberExpression[property.name='innerHTML']",
          message:
            'innerHTML 대신 React 엘리먼트를 반환하세요. 문자열을 DOM 으로 해석하는 순간 주입 경로가 생깁니다. docs/SECURITY.md 참고.',
        },
        {
          selector: "CallExpression[callee.name='eval']",
          message:
            'eval 은 CSP(script-src self) 와도 충돌하며 런타임에 실패합니다. docs/SECURITY.md 참고.',
        },
        {
          selector: "NewExpression[callee.name='Function']",
          message: 'new Function 은 eval 과 동일한 위험입니다. docs/SECURITY.md 참고.',
        },
        {
          selector: "MemberExpression[object.name='document'][property.name='cookie']",
          message:
            '이 사이트는 쿠키를 쓰지 않습니다(= 동의 배너가 필요 없습니다). 쿠키를 도입하려면 먼저 docs/SECURITY.md 를 고쳐야 합니다.',
        },
      ],
      'no-restricted-globals': [
        'error',
        {
          name: 'localStorage',
          message:
            '개인정보를 저장하지 않는다는 원칙에 따라 웹 스토리지를 쓰지 않습니다. 출석 도장은 의도적으로 "이번 방문 동안만" 유지됩니다. docs/SECURITY.md 참고.',
        },
        {
          name: 'sessionStorage',
          message: 'localStorage 와 같은 이유로 금지합니다. docs/SECURITY.md 참고.',
        },
      ],

      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/no-unnecessary-condition': 'off',
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],

      // 브라우저로 나가는 코드에서 Node 내장 모듈을 쓰면 번들이 깨진다.
      // (테스트 파일에서는 아래 override 로 풀어 준다 — 거기서는 파일을 읽어야 한다.)
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['node:*', 'fs', 'path', 'process'],
              message:
                'Node 전용 모듈입니다. 브라우저 번들에는 들어갈 수 없습니다. 파일을 읽어야 하는 검사라면 *.test.ts 안에서 하세요.',
            },
          ],
        },
      ],
    },
  },

  // ── 레이어 경계: 아래 레이어는 위 레이어를 몰라야 한다 ───────────────
  // 문서에 적어 둔 규칙은 잊히지만, 린트 규칙은 잊히지 않는다.
  {
    files: ['src/content/**/*.ts', 'src/lib/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react',
              message:
                'content/ 와 lib/ 는 화면을 모르는 순수 데이터·로직 레이어입니다. React 가 필요하다면 컴포넌트 쪽에 두세요. docs/ARCHITECTURE.md 참고.',
            },
          ],
          patterns: [
            {
              group: ['@/components/*', '@/pages/*', '@/sections/*', '*.module.css'],
              message:
                '의존 방향은 pages → sections → components → content → lib 한 방향입니다. 역방향 import 는 금지입니다. docs/ARCHITECTURE.md 참고.',
            },
            {
              group: ['node:*', 'fs', 'path'],
              message:
                'Node 전용 모듈입니다. 브라우저 번들에는 들어갈 수 없습니다. 파일을 읽어야 하는 검사라면 *.test.ts 안에서 하세요.',
            },
          ],
        },
      ],
    },
  },

  // ── 설정 파일 / 테스트 ──────────────────────────────────────────────
  {
    files: ['vite.config.ts', 'scripts/**/*.ts', 'src/test/**/*.ts'],
    languageOptions: { globals: globals.node },
    rules: {
      'no-restricted-globals': 'off',
      'no-restricted-imports': 'off',
    },
  },
  {
    files: ['**/*.test.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
      'no-restricted-syntax': 'off',
      'no-restricted-imports': 'off',
    },
  },
);
