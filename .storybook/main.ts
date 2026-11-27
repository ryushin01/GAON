import type { StorybookConfig } from '@storybook/react-native-web-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.tsx'],
  // 접근성 패널(axe). 위반은 오류로 표시하고, CI는 e2e/storybook.spec.ts가 모든 스토리를 axe로 검사해 실패시킵니다.
  addons: ['@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-native-web-vite',
    options: {
      pluginReactOptions: { babel: { plugins: [['react-native-unistyles/plugin', { root: 'src' }]] } },
    },
  },
  viteFinal: (vite) => ({
    ...vite,
    resolve: { ...vite.resolve, alias: { ...vite.resolve?.alias, '@': new URL('../src', import.meta.url).pathname } },
  }),
};

export default config;
