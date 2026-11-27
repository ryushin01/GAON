module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [['react-native-unistyles/plugin', { root: 'src' }]],
    env: {
      // Jest는 import()를 그대로 두면 실행하지 못해 require로 바꿉니다. 앱 빌드(Metro)는 import()로 묶음을 나눕니다.
      test: { plugins: ['@babel/plugin-transform-dynamic-import'] },
    },
  };
};
