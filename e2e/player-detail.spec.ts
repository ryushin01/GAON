import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/** 플레이어 화면의 더보기·가수와 앨범으로 가기·남은 시간·가사 크기·재생 목록 고르기입니다. */
async function openPlayer(page: Page) {
  await page.goto('/chart');
  await page.getByRole('button', { name: '전체 재생', exact: true }).click();
  await page.getByRole('button', { name: /플레이어 열기/ }).click();
  await expect(page.getByRole('slider', { name: '재생 위치' })).toBeVisible();
}
const player = (page: Page) => page.getByRole('main').last();
// 좁은 화면은 단추로 재생 목록·가사를 엽니다. 넓은 화면은 늘 옆에 보입니다.
async function openPanel(page: Page, name: '재생 목록 보기' | '가사 보기') {
  await expect(page.getByRole('slider', { name: '재생 위치' })).toBeVisible();
  const button = player(page).getByRole('button', { name, exact: true }).last();
  if (await button.isVisible()) await button.click();
}

test('더보기에서 플레이리스트에 담고, 앨범으로 가면 플레이어가 닫힙니다', async ({ page }) => {
  await openPlayer(page);
  await player(page).getByRole('button', { name: /더보기$/ }).first().click();
  const menu = page.getByRole('dialog', { name: /메뉴$/ });
  // 지금 듣는 곡이라 재생 목록에 넣는 항목은 없습니다.
  await expect(menu.getByRole('button', { name: '바로 다음에 재생' })).toHaveCount(0);
  await expect(menu.getByRole('button', { name: '플레이리스트에 담기' })).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await menu.getByRole('button', { name: '앨범으로 이동' }).click();
  await expect(page).toHaveURL(/\/album\//);
});

test('가수 이름을 누르면 가수 화면으로 갑니다', async ({ page }) => {
  await openPlayer(page);
  await player(page).getByRole('link').first().click();
  await expect(page).toHaveURL(/\/artist\//);
});

test('남은 시간으로 바꾸면 새로 고쳐도 남습니다', async ({ page }) => {
  await openPlayer(page);
  await player(page).getByRole('button', { name: /남은 시간으로 바꾸기/ }).click();
  await expect(player(page).getByRole('button', { name: /^-\d+:\d\d/ })).toBeVisible();
  await page.reload();
  await expect(player(page).getByRole('button', { name: /^-\d+:\d\d/ })).toBeVisible();
});

test('재생 목록에서 여러 곡을 골라 담고 뺍니다', async ({ page }, info) => {
  await openPlayer(page);
  await openPanel(page, '재생 목록 보기');
  const panel = player(page);
  await expect(panel.getByText(/^100곡 · /)).toBeVisible();
  await panel.getByRole('button', { name: '고르기', exact: true }).click();
  await panel.getByRole('checkbox', { name: '재생 목록 전체 선택' }).click();
  await expect(panel.getByText('100곡 선택')).toBeVisible();
  await panel.getByRole('checkbox', { name: '재생 목록 전체 선택' }).click();
  const rows = panel.getByRole('list', { name: '재생 목록' }).getByRole('checkbox');
  await rows.nth(1).click();
  await rows.nth(2).click();
  await page.screenshot({ path: info.outputPath('selecting.png') });
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await panel.getByRole('button', { name: '담기', exact: true }).click();
  await page.getByRole('textbox', { name: '새 플레이리스트 이름' }).fill('아침');
  await page.getByRole('button', { name: '새로 만들어 담기' }).click();
  await panel.getByRole('button', { name: '고르기', exact: true }).click();
  await rows.nth(1).click();
  await panel.getByRole('button', { name: '빼기', exact: true }).click();
  await expect(panel.getByText(/^99곡 · /)).toBeVisible();
  await page.screenshot({ path: info.outputPath('queue.png') });
});

test('가사 글자를 크게 하고, 새로 고쳐도 남습니다', async ({ page }, info) => {
  await openPlayer(page);
  await openPanel(page, '가사 보기');
  await player(page).getByRole('button', { name: /^글자 보통/ }).click();
  await expect(player(page).getByRole('button', { name: /^글자 크게/ })).toBeVisible();
  await page.screenshot({ path: info.outputPath('lyrics.png') });
  await page.reload();
  await openPanel(page, '가사 보기');
  await expect(player(page).getByRole('button', { name: /^글자 크게/ })).toBeVisible();
});

test('PC 앱의 작은 창은 조작이 모두 한 화면에 들어오고, 원래 창으로 돌아옵니다', async ({ page }) => {
  // PC 앱이 내주는 통로를 흉내 냅니다. 창 크기를 실제로 바꾸는 일은 electron/mini-window.cjs의 시험이 봅니다.
  await page.addInitScript(() => {
    const calls: boolean[] = [];
    Object.assign(window, { gaonWindow: { mini: (on: boolean) => calls.push(on) }, __mini: calls });
  });
  const calls = () => page.evaluate(() => (window as unknown as { __mini: boolean[] }).__mini);
  const size = page.viewportSize()!;
  await openPlayer(page);
  await player(page).getByRole('button', { name: '작은 창으로' }).click();
  await page.setViewportSize({ width: 340, height: 480 });
  await expect.poll(calls).toEqual([true]);
  for (const name of ['원래 창으로', '이전 곡', '다음 곡', '음소거']) await expect(player(page).getByRole('button', { name, exact: true })).toBeInViewport({ ratio: 1 });
  await expect(player(page).getByRole('slider', { name: '재생 위치' })).toBeInViewport({ ratio: 1 });
  await expect(player(page).getByRole('slider', { name: '음량 조절' })).toBeInViewport({ ratio: 1 });
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.screenshot({ path: 'test-results/mini-player.png' });

  await player(page).getByRole('button', { name: '원래 창으로' }).click();
  await page.setViewportSize(size);
  await expect.poll(calls).toEqual([true, false]);
  await expect(player(page).getByRole('button', { name: '작은 창으로' })).toBeVisible();
  // 작은 창인 채로 플레이어가 닫혀도 창은 돌아옵니다.
  await player(page).getByRole('button', { name: '작은 창으로' }).click();
  await page.goBack();
  await expect.poll(calls).toEqual([true, false, true, false]);
});
