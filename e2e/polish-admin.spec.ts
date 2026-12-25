import { expect, test, type Page } from '@playwright/test';

/** 어드민의 여백·줄바꿈·겹침 검사(pnpm test:admin). 화면 폭마다 돌립니다. */
async function enter(page: Page) {
  await page.goto('./');
  await page.getByRole('button', { name: '관리자로 둘러보기' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /오늘의 카탈로그/ })).toBeVisible();
}

const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
/** 요소 안의 글이 몇 줄로 그려졌는지 셉니다(숨긴 글은 빼고 첫 글자 마디만). */
const lines = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((items) =>
    items.map((item) => {
      const range = document.createRange();
      range.selectNodeContents(item.firstChild ?? item);
      return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size;
    }),
  );

test('모든 고르기 칸의 화살표가 글자 쪽 여백만큼 오른쪽에서 떨어지고, 긴 글과 겹치지 않습니다', async ({ page }) => {
  await enter(page);
  const check = async () => {
    const selects = await page.locator('select:visible').evaluateAll((items) =>
      items.map((item) => {
        const style = getComputedStyle(item);
        return {
          arrow: style.backgroundImage.includes('svg'),
          appearance: style.appearance,
          // 화살표 오른쪽 여백이 왼쪽 글자 여백과 같은지, 글자 칸이 화살표 앞에서 끝나는지 봅니다.
          position: style.backgroundPositionX === `right ${style.paddingLeft}` || style.backgroundPositionX === `calc(100% - ${style.paddingLeft})`,
          room: parseFloat(style.paddingRight) >= 2 * parseFloat(style.paddingLeft) + parseFloat(style.backgroundSize),
        };
      }),
    );
    expect(selects.length).toBeGreaterThan(0);
    for (const select of selects) expect(select).toEqual({ arrow: true, appearance: 'none', position: true, room: true });
  };
  await page.goto('./catalog/');
  await expect(page.getByLabel('보기')).toBeVisible();
  await check();
  // 키보드와 이름은 네이티브 select 그대로입니다.
  await page.getByLabel('보기').focus();
  await page.getByLabel('보기').selectOption({ index: 1 });
  await expect(page.getByLabel('보기')).toBeFocused();
  await page.getByRole('button', { name: '곡 추가' }).click();
  await check();
  await page.goto('./chart/');
  await expect(page.getByRole('combobox').first()).toBeVisible();
  await check();
});

test('화면이 가로로 넘치지 않고 숫자·단추 글이 한 줄에 나옵니다', async ({ page }) => {
  await enter(page);
  for (const route of ['', 'catalog/', 'chart/', 'users/', 'publish/', 'no-such-page']) {
    await page.goto(`./${route}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    if (route === 'catalog/' || route === 'users/') await expect(page.getByRole('table')).toBeVisible();
    expect(await overflow(page), route).toBeLessThanOrEqual(0);
    expect((await lines(page, '.stat-value, .ghost-button')).every((count) => count === 1), route).toBe(true);
    const stats = await page.locator('.stat').evaluateAll((items) => items.every((item) => item.scrollWidth <= item.clientWidth));
    expect(stats, `${route} 숫자 칸`).toBe(true);
  }
  // 머리말(404)이 제목 글자와 겹치지 않습니다.
  const [eyebrow, title] = await Promise.all([page.getByText('404', { exact: true }).boundingBox(), page.getByRole('heading', { level: 1 }).boundingBox()]);
  expect(title!.y).toBeGreaterThanOrEqual(eyebrow!.y + eyebrow!.height + 16);
  await page.getByRole('button', { name: '데모 데이터 초기화' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect((await lines(page, 'dialog .ghost-button')).every((count) => count === 1)).toBe(true);
});

test('폼의 나란한 칸이 같은 높이에 서고, 체크 상자는 24px이며, 목록 글이 한 글자씩 쪼개지지 않습니다', async ({ page }) => {
  await enter(page);
  await page.goto('./catalog/');
  await page.getByRole('button', { name: '곡 추가' }).click();
  const dialog = page.getByRole('dialog', { name: '곡 추가' });
  const [id, title] = await Promise.all([dialog.getByLabel('곡 ID').boundingBox(), dialog.getByLabel('곡 제목').boundingBox()]);
  // 휴대폰에서는 한 줄에 한 칸이라 높이를 견주지 않습니다.
  if (id!.x !== title!.x) expect(title!.y).toBeCloseTo(id!.y, 0);
  const check = await dialog.getByRole('checkbox').boundingBox();
  expect([check!.width, check!.height]).toEqual([24, 24]);
  await page.keyboard.press('Escape');
  await page.locator('.tabs').getByRole('button', { name: /^가수/ }).click();
  await expect(page.getByRole('cell', { name: '싱어송라이터' }).first()).toBeVisible();
  const height = await page.getByRole('cell', { name: '싱어송라이터' }).first().evaluate((cell) => {
    const range = document.createRange();
    range.selectNodeContents(cell);
    return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size;
  });
  expect(height).toBe(1);
  expect(await overflow(page)).toBeLessThanOrEqual(0);
});

test('스크롤한 뒤 연 휴대폰 메뉴가 화면을 끝까지 덮습니다', async ({ page }) => {
  await enter(page);
  await page.goto('./catalog/');
  await expect(page.getByRole('table')).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 400));
  await expect(page.locator('.site-header')).toHaveAttribute('data-scrolled', 'true');
  const menu = page.getByRole('button', { name: '메뉴' });
  // 넓은 화면에는 여닫는 메뉴가 없습니다.
  if (!(await menu.isVisible())) return;
  await menu.click();
  const box = await page.getByRole('navigation', { name: '어드민 메뉴' }).boundingBox();
  expect(box!.y + box!.height).toBeGreaterThanOrEqual(page.viewportSize()!.height - 1);
});

test('목록에 맞는 항목이 없으면 상태 영역에 안내가 나오고, 다시 찾으면 사라집니다', async ({ page }) => {
  await enter(page);
  await page.goto('./catalog/');
  const search = page.getByRole('searchbox');
  const status = page.getByRole('status');
  for (const tab of [/^곡/, /^앨범/, /^가수/]) {
    await page.locator('.tabs').getByRole('button', { name: tab }).click();
    await search.fill('없는검색어');
    await expect(status.filter({ hasText: '검색 결과가 없습니다. 검색어나 보기를 바꿔 보세요.' })).toBeVisible();
    await search.fill('');
    await expect(page.getByText('검색 결과가 없습니다', { exact: false })).toHaveCount(0);
  }
  await page.getByLabel('보기').selectOption('hidden');
  await expect(status.filter({ hasText: '숨긴 가수가 없습니다.' })).toBeVisible();
});
