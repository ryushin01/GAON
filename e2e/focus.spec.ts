import { expect, test } from '@playwright/test';

import { expectKeyboardRing, expectNoRing, tabThrough } from './support/focus';

/** 초점 표시: 푸른 테두리를 쓰지 않고, 누를 때는 숨기며 키보드로 옮길 때만 본문 글자색으로 얇게 보입니다(대표 요청, 1.14.1). */
const SCREENS: [path: string, ready: string][] = [
  ['/', '빛 (The Light)'],
  ['/chart', '100곡'],
  ['/album/bit', '빛 (The Light)'],
  ['/search', '듣고 싶은 음악을 찾아보세요'],
  ['/library', '좋아요한 곡이 없습니다'],
  ['/settings', '데모 모드입니다'],
];

for (const [path, ready] of SCREENS) {
  test(`${path} 화면을 Tab으로 옮기면 푸르지 않은 초점 표시가 보입니다`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByText(ready).first()).toBeVisible();
    expect(await tabThrough(page, 20)).toBeGreaterThan(5);
  });
}

test('개인정보 처리방침의 링크도 푸르지 않은 초점 표시를 씁니다', async ({ page }) => {
  await page.goto('/privacy.html');
  expect(await tabThrough(page, 2)).toBeGreaterThan(0);
});

test('입력 칸과 단추는 눌렀을 때 테두리가 없고, 키보드로 옮기면 다시 보입니다', async ({ page }) => {
  await page.goto('/search');
  const box = page.getByRole('searchbox');
  await box.click();
  await expect(box).toBeFocused();
  await expectNoRing(page);
  // 글자를 치는 동안에도 나오지 않습니다.
  await page.keyboard.type('bit');
  await expectNoRing(page);
  await page.keyboard.press('Tab');
  expect(await expectKeyboardRing(page)).toBe(true);

  await page.goto('/settings');
  // 실행 중에 바꾼 테마의 글자색도 따라갑니다(바탕과 대비 3:1).
  for (const name of ['라이트', '다크']) {
    await page.getByRole('button', { name, exact: true }).click();
    await expectNoRing(page);
    await page.keyboard.press('Tab');
    expect(await expectKeyboardRing(page)).toBe(true);
  }
});
