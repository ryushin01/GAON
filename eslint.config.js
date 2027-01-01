const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const jsxA11y = require('eslint-plugin-jsx-a11y');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'dist-pages/*', 'dist-admin/*', 'release/*', 'ios/*', 'android/*', 'public-media/*', 'public/event/*', 'storybook-static/*', '.expo/*', 'admin/vendor/*'],
  },
  {
    // 어드민(React DOM): jsx-a11y recommended 규칙을 모두 켭니다. 모바일·웹 앱(React Native)은 role·aria-* 속성을 쓰므로 axe E2E로 검사합니다.
    files: ['admin/src/**/*.{ts,tsx}'],
    ...jsxA11y.flatConfigs.recommended,
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      // 가로로 넘치는 표 영역(role="region")은 키보드로 스크롤하도록 초점을 받아야 합니다(axe scrollable-region-focusable).
      'jsx-a11y/no-noninteractive-tabindex': ['error', { tags: [], roles: ['tabpanel', 'region'] }],
    },
  },
  {
    // CommonJS 설정 파일(jest.config.js 등)
    files: ['**/*.{js,cjs}'],
    languageOptions: { sourceType: 'commonjs', globals: { __dirname: 'readonly', module: 'writable', require: 'readonly', process: 'readonly' } },
  },
  { files: ['jest.setup.ts', '**/*.test.ts', '**/*.test.tsx'], languageOptions: { globals: { jest: 'readonly' } } },
  // 줄 단위 eslint-disable 주석 대신 그 파일·규칙만 좁게 끕니다(2026-12-23 결정).
  // Metro는 글꼴 같은 자산을 require로만 불러옵니다.
  { files: ['src/_app/fontSources.web.ts'], rules: { '@typescript-eslint/no-require-imports': 'off' } },
  // react-native-unistyles의 테마·구간 타입은 빈 interface 확장(모듈 확장)으로만 넣을 수 있습니다.
  { files: ['src/shared/config/unistyles.ts'], rules: { '@typescript-eslint/no-empty-object-type': 'off' } },
]);
