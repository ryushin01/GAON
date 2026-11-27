import { defineConfig, devices } from '@playwright/test';

/** GitHub Pages처럼 /GAON 아래에 올린 빌드(pnpm build:web:pages)를 검사할 때만 켭니다(pnpm test:pages). */
const PAGES = process.env.PAGES_E2E === '1';
/** 운영 어드민 공개 데모(pnpm build:admin:demo)를 검사할 때만 켭니다(pnpm test:admin). */
const ADMIN = process.env.ADMIN_E2E === '1';
const ONLY_STATIC = PAGES || ADMIN;

/** 프로덕션 웹 빌드를 검사합니다. 먼저 EXPO_PUBLIC_MEDIA_BASE_URL=http://localhost:8787 pnpm build:web 이 필요합니다. */
export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:8081',
    locale: 'ko-KR',
    launchOptions: { args: ['--autoplay-policy=no-user-gesture-required'] },
  },
  projects: [
    { name: 'phone', testIgnore: /desktop\.spec|offline\.spec|admin\.spec|readme\.screenshots/, use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 740 } } },
    { name: 'wide', testIgnore: /desktop\.spec|offline\.spec|admin\.spec|readme\.screenshots/, use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'dark', testIgnore: /desktop\.spec|offline\.spec|admin\.spec|readme\.screenshots/, use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 }, colorScheme: 'dark' } },
    // 외부 요청을 모두 막고 앱에 든 데모 카탈로그로 화면이 뜨는지 봅니다(pnpm test:offline).
    { name: 'offline', testMatch: /offline\.spec/, use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'offline-phone', testMatch: /offline\.spec/, use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 740 } } },
    { name: 'desktop-app', testMatch: /desktop\.spec/ },
    // 운영 어드민 공개 데모(/GAON/admin/). 넓은 화면과 휴대폰 화면 둘 다 봅니다.
    ...(ADMIN
      ? [
          { name: 'admin', testMatch: /admin\.spec/, use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:8094/GAON/admin/', viewport: { width: 1280, height: 800 } } },
          { name: 'admin-phone', testMatch: /admin\.spec/, use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:8094/GAON/admin/', viewport: { width: 390, height: 844 } } },
        ]
      : []),
    // 하위 경로 배포에서 글꼴·데모 카탈로그 같은 앱 안의 파일을 기본 경로로 찾는지, 공개 미디어가 끊겨도 모든 화면이 뜨는지 봅니다.
    ...(PAGES ? [{ name: 'pages', testMatch: /fonts\.spec|offline\.spec/, use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:8082/GAON/', viewport: { width: 1280, height: 800 } } }] : []),
    // README 화면 촬영(pnpm screenshots). 화면 파일을 덮어쓰므로 SCREENSHOTS=1일 때만 넣습니다.
    ...(process.env.SCREENSHOTS === '1'
      ? [{ name: 'screenshots', testMatch: /readme\.screenshots\.ts/, use: { ...devices['Desktop Chrome'] } }]
      : []),
  ],
  webServer: [
    // 하위 경로 검사(PAGES_E2E=1)는 dist-pages만 띄웁니다.
    ...(ONLY_STATIC ? [] : [{ command: 'node scripts/serve-web.mjs dist 8081', url: 'http://localhost:8081', reuseExistingServer: true }]),
    { command: 'node scripts/serve-media.mjs public-media 8787', url: 'http://localhost:8787/catalog.json', reuseExistingServer: true },
    ...(PAGES ? [{ command: 'node scripts/serve-web.mjs dist-pages 8082 /GAON', url: 'http://localhost:8082/GAON/', reuseExistingServer: true }] : []),
    ...(ADMIN ? [{ command: 'node scripts/serve-web.mjs dist-admin 8094 /GAON/admin', url: 'http://localhost:8094/GAON/admin/', reuseExistingServer: true }] : []),
  ],
});
