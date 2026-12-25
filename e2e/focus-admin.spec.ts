import { expect, test, type Page } from '@playwright/test';

import { expectKeyboardRing, expectNoRing, tabThrough } from './support/focus';

async function enter(page: Page) {
  await page.getByRole('button', { name: '관리자로 둘러보기' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /오늘의 카탈로그/ })).toBeVisible();
}

/** 운영 어드민의 초점 표시(pnpm test:admin). 기준은 앱과 같습니다(e2e/focus.spec.ts). */
test('모든 화면을 Tab으로 옮기면 푸르지 않은 초점 표시가 보입니다', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('button', { name: '관리자로 둘러보기' })).toBeVisible();
  expect(await tabThrough(page, 4)).toBeGreaterThan(0);
  await enter(page);
  for (const route of ['', 'catalog/', 'chart/', 'users/', 'publish/']) {
    await page.goto(`./${route}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(await tabThrough(page, 15)).toBeGreaterThan(3);
  }
});

test('입력 칸은 눌렀을 때 테두리가 없고, 키보드로 옮기면 다시 보입니다', async ({ page }) => {
  await page.goto('./');
  await enter(page);
  await page.goto('./catalog/');
  const box = page.getByRole('main').locator('input').first();
  await box.click();
  await expect(box).toBeFocused();
  await expectNoRing(page);
  await page.keyboard.type('bit');
  await expectNoRing(page);
  await page.keyboard.press('Tab');
  expect(await expectKeyboardRing(page)).toBe(true);
});
