import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

import { touchDrag } from './support/touch';

// 웹 데모를 휴대폰 브라우저로 열면 화면을 아래로 당겨 새로 고칩니다(react-native-web의 RefreshControl은 당김을 처리하지 않아 직접 만듦).
// 터치 화면에서만 동작하고, 마우스 휠·트랙패드(PC 앱)는 당김이 되지 않습니다.
test.use({ hasTouch: true });

const done = (page: Page) => page.getByRole('status').filter({ hasText: '새로 고쳤습니다.' });
const pulling = (page: Page) => page.locator('[data-pull-indicator="pulling"]');
const lightRow = (page: Page) => page.getByRole('button', { name: /^빛 \(The Light\) 유신 .*재생$/ });

function countCatalogRequests(page: Page) {
  const seen = { count: 0 };
  page.on('request', (request) => {
    if (request.url().endsWith('/catalog.json')) seen.count += 1;
  });
  return seen;
}

test('TOP 100을 맨 위에서 터치로 당겼다 놓으면 카탈로그를 다시 받고 결과를 status로 알립니다', async ({ page }) => {
  const requests = countCatalogRequests(page);
  await page.goto('/chart');
  await expect(lightRow(page)).toBeVisible();
  const before = requests.count;

  // 임계 거리에 못 미치게 당겼다 놓으면 새로 고치지 않습니다.
  await touchDrag(page, 60, async () => expect(pulling(page)).toHaveCount(1));
  await expect(pulling(page)).toHaveCount(0);
  await expect(done(page)).toHaveCount(0);
  expect(requests.count).toBe(before);

  await touchDrag(page, 240, async () => expect(pulling(page)).toHaveCount(1));
  await expect(done(page)).toBeAttached();
  expect(requests.count).toBeGreaterThan(before);
  // 다 받으면 진행 표시가 사라지고 목록은 그대로 있습니다.
  await expect(page.locator('[data-pull-indicator="refreshing"]')).toHaveCount(0);
  await expect(lightRow(page)).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
});

test('버튼이 화면 아래에 있는 홈과, 스크롤 화면인 보관함도 당기면 새로 고칩니다', async ({ page }) => {
  const requests = countCatalogRequests(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { name: '빛 (The Light)', level: 2 })).toBeVisible();
  let before = requests.count;
  await touchDrag(page, 240, async () => expect(pulling(page)).toHaveCount(1));
  await expect(done(page)).toBeAttached();
  expect(requests.count).toBeGreaterThan(before);

  await page.goto('/library');
  await expect(page.getByRole('heading', { name: '보관함' })).toBeVisible();
  before = requests.count;
  await touchDrag(page, 240, async () => expect(pulling(page)).toHaveCount(1));
  await expect(done(page)).toBeAttached();
  expect(requests.count).toBeGreaterThan(before);
});

test('화면을 옮긴 뒤에는 지금 보이는 화면만 당겨집니다', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: '빛 (The Light)', level: 2 })).toBeVisible();
  // 홈은 숨겨진 채 남아 있습니다. 홈의 진행 표시까지 함께 움직이면 표시가 둘이 됩니다.
  await page.getByRole('link', { name: '보관함', exact: true }).click();
  await expect(page.getByRole('heading', { name: '보관함' })).toBeVisible();
  await touchDrag(page, 240, async () => expect(pulling(page)).toHaveCount(1));
  await expect(done(page)).toHaveCount(1);
});

test('스크롤이 맨 위가 아니거나 마우스 휠로 넘겨 올리면 새로 고치지 않습니다', async ({ page }) => {
  const requests = countCatalogRequests(page);
  await page.goto('/chart');
  await expect(lightRow(page)).toBeVisible();
  const before = requests.count;

  // 마우스 휠·트랙패드로 맨 위에서 더 올려도 당김이 아닙니다.
  await page.mouse.move(180, 400);
  await page.mouse.wheel(0, -600);
  await expect(pulling(page)).toHaveCount(0);

  // 목록을 내린 뒤에는 아래로 끌어도 스크롤만 올라갑니다.
  await touchDrag(page, -300);
  await expect.poll(() => page.evaluate(() => [...document.querySelectorAll('*')].some((el) => el.scrollTop > 0))).toBe(true);
  await touchDrag(page, 120, async () => expect(pulling(page)).toHaveCount(0));
  await expect(page.getByRole('status').filter({ hasText: /새로 고/ })).toHaveCount(0);
  expect(requests.count).toBe(before);
});

test('동작 줄이기 설정이면 진행 표시가 돌거나 미끄러지지 않습니다', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/chart');
  await expect(lightRow(page)).toBeVisible();
  await touchDrag(page, 240, async () => {
    await expect(pulling(page)).toHaveCount(1);
    expect(await pulling(page).evaluate((el) => [getComputedStyle(el).transitionDuration, el.querySelector('span')?.style.transform])).toEqual(['0s', '']);
  });
  await expect(done(page)).toBeAttached();
});
