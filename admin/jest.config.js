// 어드민(React DOM) 단위·컴포넌트 테스트입니다. 앱(jest-expo)과 따로 jsdom에서 돌립니다.
const path = require('node:path');

module.exports = {
  rootDir: path.resolve(__dirname, '..'),
  roots: ['<rootDir>/admin/src'],
  testEnvironment: 'jsdom',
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
