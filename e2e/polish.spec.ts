import { expect, test } from '@playwright/test';

import { expectKeyboardRing, expectNoRing } from './support/focus';

test('제목 줄과 바로 아래 조작이 붙지 않고, 안내 글이 낱말 중간에서 끊기지 않습니다', async ({ page }) => {
  const gapBelowTitle = async (below: ReturnType<typeof page.getByRole>) => {
    const title = await page.getByRole('heading', { level: 1 }).last().boundingBox();
    const box = await below.boundingBox();
    return box!.y - (title!.y + title!.height);
  };
  await page.goto('/search');
  await expect(page.getByRole('searchbox')).toBeVisible();
  expect(await gapBelowTitle(page.getByRole('searchbox'))).toBeGreaterThanOrEqual(8);

  await page.goto('/library');
  await expect(page.getByText('좋아요한 곡이 없습니다')).toBeVisible();
  expect(await gapBelowTitle(page.getByRole('button', { name: '좋아요', exact: true }))).toBeGreaterThanOrEqual(8);
  await page.getByRole('button', { name: '오프라인', exact: true }).click();
  // 줄이 바뀐 자리마다 앞 글자나 뒤 글자가 빈칸인지 봅니다.
  const broken = await page.getByText('오프라인으로 저장한 곡이 없습니다').evaluate((item) => {
    const node = item.firstChild;
    if (!node?.textContent) return ['글 없음'];
    const text = node.textContent;
    const top = (index: number) => {
      const range = document.createRange();
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      return Math.round(range.getBoundingClientRect().top);
    };
    return [...text].flatMap((_, i) => (i > 0 && text[i] !== ' ' && text[i - 1] !== ' ' && top(i) !== top(i - 1) ? [text.slice(i - 2, i + 2)] : []));
  });
  expect(broken).toEqual([]);
});

test('검색 칸은 키보드로 들어왔을 때만 상자 전체에 초점 선이 둘러집니다', async ({ page }) => {
  await page.goto('/search');
  const box = page.getByRole('search');
  const input = page.getByRole('searchbox');
  const outline = (target: typeof box) => target.evaluate((el) => getComputedStyle(el).outlineStyle);
  await input.click();
  await expectNoRing(page);
  expect(await outline(box)).toBe('none');
  await input.fill('빛');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(input).toBeFocused();
  // 상자에 한 줄만 보이고 안쪽 입력 칸에는 따로 그리지 않습니다.
  expect(await expectKeyboardRing(page)).toBe(true);
  expect(await outline(box)).toBe('solid');
  expect(await outline(input)).toBe('none');
  // 상자 안의 지우기 버튼으로 옮기면 선이 버튼으로 갑니다.
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: '검색어 지우기' })).toBeFocused();
  expect(await outline(box)).toBe('none');
  expect(await expectKeyboardRing(page)).toBe(true);
});

for (const [path, eyebrow] of [
  ['/no-such-page', 'GAON / NOT FOUND'],
  ['/playlist/none', 'GAON / PLAYLIST'],
  ['/album/none', 'GAON / ALBUM'],
  ['/artist/none', 'GAON / ARTIST'],
  ['/track/none', 'GAON / TRACK'],
]) {
  test(`${path} 화면의 머리말에 화면 이름이 있습니다`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByText(eyebrow, { exact: true })).toBeVisible();
  });
}

test('360px TOP 100의 곡 제목 칸이 넓고, 단추는 44px 그대로 화면 안에 있습니다', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/chart');
  const play = page.getByRole('button', { name: /^작은 골목 .*재생$/ });
  await expect(play).toBeVisible();
  // 고치기 전에는 98px이었습니다.
  const width = await play.getByText(/^작은 골목/).evaluate((el) => el.closest('[role="button"]')!.lastElementChild!.getBoundingClientRect().width);
  expect(width).toBeGreaterThanOrEqual(130);
  for (const target of [page.getByRole('checkbox', { name: /^작은 골목.* 선택$/ }), page.getByRole('button', { name: /^작은 골목.* 좋아요$/ }), page.getByRole('button', { name: /^작은 골목.* 더보기$/ })]) {
    const area = await target.boundingBox();
    expect(area!.width).toBeGreaterThanOrEqual(44);
    expect(area!.x).toBeGreaterThanOrEqual(0);
    expect(area!.x + area!.width).toBeLessThanOrEqual(360);
    // 가장자리까지 그 요소가 눌리는지 봅니다(이웃 요소에 가려지지 않음).
    const edges = await target.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return [r.left + 1, r.right - 1].map((x) => el.contains(document.elementFromPoint(x, r.top + r.height / 2)));
    });
    expect(edges).toEqual([true, true]);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
