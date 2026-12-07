// 웹 빌드에서 react-native-reanimated/scripts/validate-worklets-version 대신 쓰는 파일입니다(metro.config.js).
// 원래 파일은 개발 모드에서 reanimated와 worklets 버전이 맞는지 semver로 검사합니다.
// 웹 프로덕션에서는 부르지 않는데도 semver가 통째로 첫 묶음에 들어가 수 kB를 차지해서, 웹에서는 늘 "맞음"으로 둡니다.
// 버전 검사는 iOS·Android 개발 빌드와 `npx expo install --check`가 계속 합니다.
'use strict';

module.exports = function validateVersion() {
  return { ok: true };
};
