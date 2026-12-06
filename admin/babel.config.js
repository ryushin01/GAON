// 어드민 테스트용 변환입니다(빌드는 Vite가 함). 앱과 같은 babel-preset-expo로 TypeScript·JSX를 바꿉니다.
// 화면을 지연 로딩(`import()`)하므로 CommonJS로 도는 jest에서도 `import()`가 되도록 바꿉니다.
module.exports = {
  presets: ['babel-preset-expo'],
  plugins: ['@babel/plugin-transform-dynamic-import'],
};
