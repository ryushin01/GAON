import { defineConfig, devices } from '@playwright/test';

/** GitHub Pages처럼 /GAON 아래에 올린 빌드(pnpm build:web:pages)를 검사할 때만 켭니다(pnpm test:pages). */
const PAGES = process.env.PAGES_E2E === '1';
/** 운영 어드민 공개 데모(pnpm build:admin:demo)를 검사할 때만 켭니다(pnpm test:admin). */
const ADMIN = process.env.ADMIN_E2E === '1';
/**
 * 시각 회귀·Storybook 검사(pnpm test:visual). 웹 빌드(dist), 어드민 데모 빌드(dist-admin), storybook-static을 함께 띄웁니다.
 * 화면 비교 기준 이미지는 Linux CI에서 만든 것만 씁니다(글꼴 렌더링이 운영체제마다 달라서). 다른 운영체제에서는 axe만 봅니다.
 */
const VISUAL = process.env.VISUAL_E2E === '1';
const ONLY_STATIC = PAGES || ADMIN;
/** README 화면 촬영(pnpm screenshots). 화면 파일을 덮어쓰므로 SCREENSHOTS=1일 때만 켭니다. */
const SCREENSHOTS = process.env.SCREENSHOTS === '1';
/**
 * 촬영할 때만 포트를 환경 변수로 바꿀 수 있습니다(다른 작업이 기본 포트를 쓰고 있을 때).
 * SCREENSHOT_MEDIA_PORT는 웹을 빌드할 때의 EXPO_PUBLIC_MEDIA_BASE_URL 포트와 같아야 합니다.
 */
const shotPort = (name: string, fallback: number) => (SCREENSHOTS ? Number(process.env[name] ?? fallback) : fallback);
const WEB_PORT = shotPort('SCREENSHOT_WEB_PORT', 8081);
const MEDIA_PORT = shotPort('SCREENSHOT_MEDIA_PORT', 8787);
const ADMIN_PORT = shotPort('SCREENSHOT_ADMIN_PORT', 8094);
/**
 * 촬영은 이미 떠 있는 서버를 기본으로 다시 쓰지 않습니다(같은 포트의 다른 빌드를 찍어 README 화면을 덮어쓰지 않게).
 * 포트가 이미 쓰이고 있으면 멈추므로, 포트를 바꾸거나 내 서버가 맞을 때만 SCREENSHOT_REUSE_SERVER=1을 줍니다.
 */
// CI(실행기 로컬 검사 포함)에서는 떠 있는 서버를 다시 쓰지 않는다. 같은 Mac에서 다른 검사가 띄운 서버를 검사해 결과가 섞였음(2026-12-19 #107)
const REUSE = SCREENSHOTS ? process.env.SCREENSHOT_REUSE_SERVER === '1' : !process.env.CI;

/** 프로덕션 웹 빌드를 검사합니다. 먼저 EXPO_PUBLIC_MEDIA_BASE_URL=http://localhost:8787 pnpm build:web 이 필요합니다. */
export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  // CI에서는 실패할 때 올릴 HTML 리포트도 남깁니다(차이 이미지 포함).
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  // 시각 회귀 기준 이미지는 운영체제 이름 없이 저장합니다(Linux CI 결과물만 커밋).
  snapshotPathTemplate: '{testDir}/__screenshots__/{testFilePath}/{projectName}/{arg}{ext}',
  expect: {
    toHaveScreenshot: { animations: 'disabled', caret: 'hide', scale: 'css', maxDiffPixelRatio: 0.01 },
  },
  use: {
    baseURL: `http://localhost:${WEB_PORT}`,
    locale: 'ko-KR',
    launchOptions: { args: ['--autoplay-policy=no-user-gesture-required'] },
  },
  projects: [
    { name: 'phone', testIgnore: /desktop\.spec|offline\.spec|admin(-local)?\.spec|visual\.spec|storybook\.spec|readme\.screenshots/, use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 740 } } },
    { name: 'wide', testIgnore: /desktop\.spec|offline\.spec|admin(-local)?\.spec|visual\.spec|storybook\.spec|readme\.screenshots/, use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'dark', testIgnore: /desktop\.spec|offline\.spec|admin(-local)?\.spec|visual\.spec|storybook\.spec|readme\.screenshots/, use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 }, colorScheme: 'dark' } },
    // 외부 요청을 모두 막고 앱에 든 데모 카탈로그로 화면이 뜨는지 봅니다(pnpm test:offline).
    { name: 'offline', testMatch: /offline\.spec/, use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'offline-phone', testMatch: /offline\.spec/, use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 740 } } },
    { name: 'desktop-app', testMatch: /desktop\.spec/ },
    // 운영 어드민 공개 데모(/GAON/admin/). 넓은 화면과 휴대폰 화면 둘 다 봅니다.
    ...(ADMIN
      ? [
          { name: 'admin', testMatch: /admin\.spec/, use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:8094/GAON/admin/', viewport: { width: 1280, height: 800 } } },
          // 음원을 이 기기에 저장하는 어드민(pnpm admin:local)입니다. 공개 데모 빌드는 저장하지 않아 따로 띄웁니다.
          { name: 'admin-local', testMatch: /admin-local\.spec/, use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:8095/', viewport: { width: 1280, height: 800 } } },
          { name: 'admin-phone', testMatch: /admin\.spec/, use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:8094/GAON/admin/', viewport: { width: 390, height: 844 } } },
        ]
      : []),
    // 시각 회귀: 웹·어드민 주요 화면(넓은 화면·휴대폰)과 Storybook(모든 스토리 axe·화면 비교)
    ...(VISUAL
      ? [
          { name: 'visual', testMatch: /visual\.spec/, use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' as const } },
          { name: 'visual-phone', testMatch: /visual\.spec/, use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' as const } },
          { name: 'storybook', testMatch: /storybook\.spec/, use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:6007/', viewport: { width: 800, height: 600 }, reducedMotion: 'reduce' as const } },
        ]
      : []),
    // 하위 경로 배포에서 글꼴·데모 카탈로그 같은 앱 안의 파일을 기본 경로로 찾는지, 공개 미디어가 끊겨도 모든 화면이 뜨는지 봅니다.
    ...(PAGES ? [{ name: 'pages', testMatch: /fonts\.spec|offline\.spec/, use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:8082/GAON/', viewport: { width: 1280, height: 800 } } }] : []),
    // README 화면 촬영(pnpm screenshots). 화면 파일을 덮어쓰므로 SCREENSHOTS=1일 때만 넣습니다.
    ...(SCREENSHOTS
      ? [{ name: 'screenshots', testMatch: /readme\.screenshots\.ts/, use: { ...devices['Desktop Chrome'] } }]
      : []),
  ],
  webServer: [
    // 하위 경로 검사(PAGES_E2E=1)는 dist-pages만 띄웁니다.
    ...(ONLY_STATIC ? [] : [{ command: `node scripts/serve-web.mjs dist ${WEB_PORT}`, url: `http://localhost:${WEB_PORT}`, reuseExistingServer: REUSE }]),
    { command: `node scripts/serve-media.mjs public-media ${MEDIA_PORT}`, url: `http://localhost:${MEDIA_PORT}/catalog.json`, reuseExistingServer: REUSE },
    ...(ADMIN ? [{ command: 'ADMIN_PORT=8095 pnpm admin:local', url: 'http://localhost:8095/', reuseExistingServer: false }] : []),
    ...(PAGES ? [{ command: 'node scripts/serve-web.mjs dist-pages 8082 /GAON', url: 'http://localhost:8082/GAON/', reuseExistingServer: true }] : []),
    ...(VISUAL ? [{ command: 'node scripts/serve-web.mjs storybook-static 6007', url: 'http://localhost:6007/iframe.html', reuseExistingServer: true }] : []),
    ...(ADMIN || VISUAL || SCREENSHOTS ? [{ command: `node scripts/serve-web.mjs dist-admin ${ADMIN_PORT} /GAON/admin`, url: `http://localhost:${ADMIN_PORT}/GAON/admin/`, reuseExistingServer: REUSE }] : []),
  ],
});
