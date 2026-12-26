import { AxeBuilder } from '@axe-core/playwright';
import { devices, expect, test } from '@playwright/test';

/** 플레이어의 음량 막대와 음소거입니다. 재생기가 만든 소리 요소를 붙잡아 실제 음량을 봅니다. */
test('음량 막대·음소거·단축키로 소리 크기를 바꾸고, 새로 고쳐도 남습니다', async ({ page }, info) => {
  await page.addInitScript(() => {
    const media: HTMLMediaElement[] = [];
    Object.assign(window, { gaonMedia: media });
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) {
      if (!media.includes(this)) media.push(this);
      return play.call(this);
    };
  });
  const gain = () => page.evaluate(() => (window as unknown as { gaonMedia: HTMLMediaElement[] }).gaonMedia.at(-1)?.volume ?? -1);
  await page.goto('/chart');
  await page.getByRole('button', { name: '전체 재생', exact: true }).click();
  await page.getByRole('button', { name: /플레이어 열기/ }).click();
  const slider = page.getByRole('slider', { name: '음량 조절' }).last();
  await expect(slider).toHaveAttribute('aria-valuetext', '100%');
  await expect.poll(gain).toBe(1);
  // 막대의 가운데를 누르면 절반쯤이 되고, 소리가 바로 작아집니다.
  await slider.click();
  await expect.poll(gain).toBeLessThan(0.35);
  await slider.focus();
  await page.keyboard.press('Home');
  await expect.poll(gain).toBe(0);
  await page.keyboard.press('End');
  await expect.poll(gain).toBe(1);
  await page.keyboard.press('ArrowLeft');
  await expect(slider).toHaveAttribute('aria-valuetext', '95%');
  // 음소거하고 풀면 전의 크기로 돌아옵니다.
  await page.getByRole('button', { name: '음소거', exact: true }).last().click();
  await expect(slider).toHaveAttribute('aria-valuetext', '음소거');
  await expect.poll(gain).toBe(0);
  await page.getByRole('button', { name: '음소거 풀기' }).last().click();
  await expect(slider).toHaveAttribute('aria-valuetext', '95%');
  await page.keyboard.press('Shift+ArrowDown');
  await expect(slider).toHaveAttribute('aria-valuetext', '90%');
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.screenshot({ path: info.outputPath('volume.png') });
  await page.reload();
  await expect(page.getByRole('slider', { name: '음량 조절' }).last()).toHaveAttribute('aria-valuetext', '90%');
});

test('손가락으로 쓰는 휴대폰은 기기의 음량 단추를 쓰므로 그리지 않습니다', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ ...devices['Pixel 7'], baseURL });
  const page = await context.newPage();
  await page.goto('/chart');
  await page.getByRole('button', { name: '전체 재생', exact: true }).click();
  await page.getByRole('button', { name: /플레이어 열기/ }).click();
  await expect(page.getByRole('slider', { name: '재생 위치' })).toBeVisible();
  await expect(page.getByRole('slider', { name: '음량 조절' })).toHaveCount(0);
  await context.close();
});
