const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'dist-pages/*', 'dist-admin/*', 'release/*', 'ios/*', 'android/*', 'public-media/*', 'storybook-static/*', '.expo/*', 'admin/vendor/*'],
  },
  { files: ['jest.setup.ts', '**/*.test.ts', '**/*.test.tsx'], languageOptions: { globals: { jest: 'readonly' } } },
]);
