// Unistyles(스타일 라이브러리)에 테마와 화면 너비 구간을 등록합니다.
// 이 파일은 불러오기만 해도 실행되는 "부수 효과 모듈"이라, 앱 진입점(index.ts)이 가장 먼저 불러옵니다.

import { StyleSheet } from 'react-native-unistyles';

import { breakpoints, darkTheme, lightTheme } from './theme';

// 등록할 테마와 구간의 타입입니다. 아래 모듈 확장에 넘겨 타입 검사에 쓰이게 합니다.
type AppThemes = { light: typeof lightTheme; dark: typeof darkTheme };
type AppBreakpoints = typeof breakpoints;

// 모듈 확장(declaration merging): 라이브러리가 비워 둔 interface에 우리 타입을 끼워 넣습니다.
// 이렇게 해 두면 StyleSheet.create((theme) => …)의 theme이 any가 아니라 우리 테마 타입으로 추론됩니다.
declare module 'react-native-unistyles' {
  /* eslint-disable @typescript-eslint/no-empty-object-type -- 모듈 확장은 interface로만 할 수 있습니다. */
  export interface UnistylesThemes extends AppThemes {}
  export interface UnistylesBreakpoints extends AppBreakpoints {}
  /* eslint-enable @typescript-eslint/no-empty-object-type */
}

// 실제 등록입니다. adaptiveThemes를 켜면 운영체제의 라이트·다크 설정을 따라 테마가 바뀝니다.
// 사용자가 직접 고른 테마는 features/change-theme이 이 설정을 끄고 적용합니다.
StyleSheet.configure({
  themes: { light: lightTheme, dark: darkTheme },
  breakpoints,
  settings: { adaptiveThemes: true },
});
