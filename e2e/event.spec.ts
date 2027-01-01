// 청음 행사: 목록 화면, 견줘 듣기 창, 한 문서 안에서 도는 공간입니다. 소리는 데모 카탈로그의 지어낸 곡만 씁니다.

import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function openEvent(page: Page) {
  await page.goto('/event');
  await expect(page.getByRole('heading', { name: '들어 볼 아홉 곡' })).toBeVisible();
}
const compareButton = (page: Page) => page.getByRole('button', { name: /^견줘 듣기, 빛/ });
const enterButton = (page: Page) => page.getByRole('button', { name: /공간으로 들어가기/ });

test('홈에서 청음 행사로 가면 아홉 곡이 있고 axe 위반이 없습니다', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /청음 행사 보기/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: '청음 행사' })).toBeVisible();
  await expect(page.getByRole('button', { name: /^견줘 듣기,/ })).toHaveCount(9);
  await expect(page).toHaveTitle('청음 행사 - GAON');
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('견줘 듣기 창에서 두 소리를 오가고, 맞혀 보고, Escape로 닫으면 단추로 돌아옵니다', async ({ page }) => {
  await openEvent(page);
  await compareButton(page).click();
  const dialog = page.getByRole('dialog');
  const everyday = dialog.getByRole('button', { name: /일반 음질/ });
  await expect(everyday).toBeEnabled({ timeout: 20_000 });
  // 받으면 바로 원음부터 들려줍니다.
  await expect(dialog.getByRole('button', { name: /^원음/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(dialog.getByRole('button', { name: '멈춤' })).toBeVisible();
  await everyday.click();
  await expect(everyday).toHaveAttribute('aria-pressed', 'true');
  expect((await new AxeBuilder({ page }).include('dialog').analyze()).violations).toEqual([]);

  await dialog.getByRole('button', { name: '맞혀 보기' }).click();
  // 맞히는 동안에는 어느 쪽이 원음인지 이름으로 드러나지 않습니다.
  await expect(dialog.getByRole('button', { name: /^원음/ })).toHaveCount(0);
  await dialog.getByRole('button', { name: '1번', exact: true }).click();
  await expect(dialog.getByText(/1번 가운데 [01]번/)).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(compareButton(page)).toBeFocused();
});

test('듣던 곡은 견줘 듣는 동안 멈추고, 닫으면 이어집니다', async ({ page }) => {
  await openEvent(page);
  await page.getByRole('button', { name: /^빛.*재생$/ }).click();
  const pause = page.getByRole('button', { name: '일시정지' }).first();
  await expect(pause).toBeVisible();
  await compareButton(page).click();
  await expect(page.getByRole('dialog').getByRole('button', { name: '멈춤' })).toBeVisible({ timeout: 20_000 });
  await expect(page.getByRole('button', { name: '일시정지', includeHidden: true })).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(pause).toBeVisible();
});

test('공간은 iframe 없이 이 문서 안에서 돌고, 뒤로 가면 모두 거둡니다', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await openEvent(page);
  await enterButton(page).click();
  const space = page.getByRole('dialog', { name: 'GAON 청음 행사' });
  await expect(space).toBeVisible();
  await expect(space.getByText(/들어가기/).first()).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('iframe')).toHaveCount(0);
  // 뒤의 화면은 초점과 화면 낭독기에서 빠집니다.
  await expect(page.locator('#root')).toHaveAttribute('inert', '');
  await page.goBack();
  await expect(space).toHaveCount(0);
  await expect(page.locator('#root')).not.toHaveAttribute('inert', '');
  await expect(page.locator('head [data-gaon-event]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('공간의 파일을 받지 못하면 까닭을 알리고 다시 들어갈 수 있습니다', async ({ page }) => {
  await page.route('**/event/frame.js', (route) => route.abort());
  await openEvent(page);
  await enterButton(page).click();
  await expect(page.getByRole('alert')).toContainText('공간을 열지 못했습니다');
  await page.unroute('**/event/frame.js');
  await enterButton(page).click();
  await expect(page.getByRole('dialog', { name: 'GAON 청음 행사' })).toBeVisible();
});

// 장면 코드는 안쪽 장면을 주소로 찾아 준비가 끝났는지 묻습니다. 못 찾으면 시간 초과 20초를 다 기다려 「들어가기」가 늦게 나타났습니다(23초, 원본 10초).
test('공간의 틀은 안쪽 장면을 원본처럼 iframe 선택자와 주소로 찾습니다', async ({ page }) => {
  await page.goto('/event/content.js');
  await page.addScriptTag({ url: '/event/frame.js' });
  const found = await page.evaluate(
    () =>
      new Promise<(string | null)[]>((resolve) => {
        type Scene = { css: string; html: string; run: (win: unknown, doc: Document) => void };
        type Space = { page: (path: string, scene: Scene) => void; start: (host: HTMLElement, options: object) => void };
        const space = (window as Window & { GaonEvent?: Space }).GaonEvent;
        space?.page('sea', { css: '', html: '', run: () => {} });
        space?.page('shell', {
          css: '',
          html: '<v-frame src="sea.html?deep=1"></v-frame>',
          run: (_, doc) => {
            const made = doc.createElement('iframe');
            made.src = 'sea.html';
            resolve([doc.querySelector('iframe[src*="sea.html"]')?.getAttribute('src') ?? null, made.getAttribute('src')]);
          },
        });
        space?.start(document.body, { base: '/event/', lang: 'ko' });
      }),
  );
  expect(found).toEqual(['sea.html?deep=1', 'sea.html']);
});
