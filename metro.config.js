// Metro(번들러) 설정입니다. Expo 기본 설정에 웹 전용 바꿔치기 하나만 더합니다.
// https://docs.expo.dev/guides/customizing-metro/
const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// 웹 묶음에서만 바꿔 쓸 모듈입니다. 까닭은 각 파일 맨 위에 적었습니다.
const WEB_REPLACEMENTS = {
  'react-native-reanimated/scripts/validate-worklets-version': path.join(__dirname, 'scripts/metro/reanimated-version-check.web.js'),
};

config.resolver.resolveRequest = (context, moduleName, platform) => {
  const replacement = platform === 'web' ? WEB_REPLACEMENTS[moduleName] : undefined;
  if (replacement) return { type: 'sourceFile', filePath: replacement };
  // 나머지는 기본 방식으로 찾습니다.
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
