import { expect, test } from '@playwright/test';

import { COMPARE_SCREENSHOTS, settle, stabilize } from './support/stable';

/**
 * 시각 회귀(pnpm test:visual). 웹·어드민 주요 화면을 넓은 화면(visual)과 휴대폰(visual-phone)에서 기준 이미지와 비교합니다.
 * 바깥 요청을 모두 막아 앱에 든 데모 카탈로그로 그리므로 공개 미디어 상태와 상관없이 같은 화면이 나옵니다.
 * 기준 이미지는 Linux CI 결과물(e2e/__screenshots__)이고, 화면을 일부러 바꿨으면 CI가 올린 결과물로 바꿉니다(docs/ci-deploy.md).
 */
// 환경 조건부 건너뜀: 글꼴 렌더링이 OS마다 달라 기준 이미지(Linux CI 결과물)와 맞는 Linux에서만 비교합니다.
test.skip(!COMPARE_SCREENSHOTS, '기준 이미지는 Linux CI에서만 비교합니다.');

const APP = 'http://localhost:8081/';
const ADMIN = 'http://localhost:8094/GAON/admin/';

test.beforeEach(async ({ page, context }) => {
  await context.route((url) => !url.href.startsWith(APP) && !url.href.startsWith(ADMIN), (route) => route.abort('internetdisconnected'));
  await stabilize(page);
});

const APP_SCREENS: [name: string, path: string, ready: string][] = [
  ['app-home', '', '빛 (The Light)'],
  ['app-chart', 'chart', '100곡'],
  ['app-album', 'album/bit', '빛 (The Light)'],
  ['app-artist', `artist/${encodeURIComponent('유신')}`, '유신'],
  ['app-track', 'track/bit-1', '빛 (The Light)'],
  ['app-library', 'library', '좋아요한 곡이 없습니다'],
  ['app-search', 'search', '듣고 싶은 음악을 찾아보세요'],
  ['app-event', 'event', '들어 볼 아홉 곡'],
  ['app-settings', 'settings', '데모 모드입니다'],
  ['app-not-found', 'no-such-page', '찾을 수 없는 페이지입니다'],
];

for (const [name, path, ready] of APP_SCREENS) {
  test(`웹 ${name} 화면이 기준 이미지와 같습니다`, async ({ page }) => {
    await page.goto(APP + path);
    await expect(page.getByText(ready).first()).toBeVisible({ timeout: 20_000 });
    await settle(page);
    await expect(page).toHaveScreenshot(`${name}.png`);
  });
}

test('웹 검색 결과 화면이 기준 이미지와 같습니다', async ({ page }) => {
  await page.goto(`${APP}search`);
  await page.getByRole('searchbox').or(page.getByRole('textbox')).first().fill('유신');
  await expect(page.getByRole('button', { name: /^빛 \(The Light\) 유신 .*재생$/ }).first()).toBeVisible({ timeout: 20_000 });
  await settle(page);
  await expect(page).toHaveScreenshot('app-search-results.png');
});

test('어드민 입장·모든 화면이 기준 이미지와 같습니다', async ({ page }) => {
  await page.goto(ADMIN);
  await expect(page.getByRole('button', { name: '관리자로 둘러보기' })).toBeVisible();
  await settle(page);
  await expect(page).toHaveScreenshot('admin-entry.png');
  await page.getByRole('button', { name: '관리자로 둘러보기' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /오늘의 카탈로그/ })).toBeVisible();
  await settle(page);
  await expect(page).toHaveScreenshot('admin-dashboard.png');
  for (const route of ['catalog', 'chart', 'users', 'publish']) {
    await page.goto(`${ADMIN}${route}/`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot(`admin-${route}.png`);
  }
});
