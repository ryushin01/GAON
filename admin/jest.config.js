// 어드민(React DOM) 단위·컴포넌트 테스트입니다. 앱(jest-expo)과 따로 jsdom에서 돌립니다.
const path = require('node:path');

module.exports = {
  rootDir: path.resolve(__dirname, '..'),
  roots: ['<rootDir>/admin/src'],
  testEnvironment: 'jsdom',
  // 데모 카탈로그(곡 345곡)를 jsdom에 그리는 화면 흐름 테스트라 앱 테스트보다 길게 둡니다.
  testTimeout: 20000,
  setupFilesAfterEnv: ['<rootDir>/admin/jest.setup.ts'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'mjs', 'json'],
  transform: { '^.+\\.(m?js|jsx|ts|tsx)$': ['babel-jest', { configFile: path.resolve(__dirname, 'babel.config.js') }] },
  transformIgnorePatterns: ['/node_modules/(?!(zod|zustand)/)'],
  moduleNameMapper: {
    '^@admin/(.*)$': '<rootDir>/admin/src/$1',
    '\\.css$': '<rootDir>/admin/jest.style.js',
  },
  testEnvironmentOptions: { customExportConditions: ['browser', 'require', 'default'] },
};
