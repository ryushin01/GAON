import type { Page } from '@playwright/test';

/**
 * 손가락 하나로 화면 가운데를 아래(dy > 0) 또는 위로 끕니다. 손을 떼기 전에 `whileDown`을 부릅니다.
 * 터치 이벤트를 보내므로 `test.use({ hasTouch: true })`가 필요합니다.
 */
export async function touchDrag(page: Page, dy: number, whileDown?: () => Promise<void>) {
  const cdp = await page.context().newCDPSession(page);
  const size = page.viewportSize();
  const x = (size?.width ?? 360) / 2;
  const from = dy > 0 ? 320 : 620;
  const point = (y: number) => [{ x, y, id: 1 }];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: point(from) });
  for (let step = 1; step <= 10; step += 1) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: point(from + (dy * step) / 10) });
  }
  await whileDown?.();
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await cdp.detach();
}
