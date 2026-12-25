import { expect, test } from '@playwright/test';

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
