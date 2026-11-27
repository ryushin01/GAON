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
  // 커버리지(pnpm test:coverage): 어드민 전체와 배포 때 게시본을 검사·반영하는 스크립트를 셉니다.
  collectCoverageFrom: ['admin/src/**/*.{ts,tsx}', '!admin/src/**/*.test.{ts,tsx}', 'scripts/catalog-publication.mjs'],
  coverageDirectory: '<rootDir>/coverage/admin',
  coverageReporters: ['text-summary', 'json-summary', 'lcov'],
  // 로직 계층(게시용 catalog.json 만들기·배포 때 게시본 검사)은 80%, 나머지 전체는 1.4.2 때 값 아래로 내려가지 않게 합니다.
  coverageThreshold: {
    global: { statements: 51.7, branches: 50, functions: 52, lines: 53.3 },
    './admin/src/shared/lib/buildCatalog.ts': { statements: 80, lines: 80 },
    './scripts/catalog-publication.mjs': { statements: 80, lines: 80 },
  },
};
