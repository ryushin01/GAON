import { expect, type Page } from '@playwright/test';

/** 지금 초점을 가진 요소의 외곽선·테두리·그림자입니다. 초점이 본문(body)에 있으면 null입니다. */
export function focusStyle(page: Page) {
  return page.evaluate(() => {
    const active = document.activeElement;
    if (!active || active === document.body) return null;
    // 화면을 열 때 코드로 초점을 옮긴 본문(main)은 Tab으로 닿는 자리가 아니라 재지 않습니다.
    if (active.matches('main, [role="main"]')) return null;
    // 검색 칸은 입력 칸 대신 감싼 상자(role=search)에 초점 선을 그립니다.
    const el = (active.matches('input') && active.closest('[role="search"]')) || active;
    const style = getComputedStyle(el);
    // 색 표기(rgb·oklch 등)와 상관없이 RGB 값으로 비교하도록 캔버스에 칠해 읽습니다.
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const rgb = (color: string) => {
      if (!context) return [0, 0, 0];
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)];
    };
    return {
      name: `${el.tagName.toLowerCase()} ${el.getAttribute('aria-label') ?? el.textContent?.trim().slice(0, 30) ?? ''}`,
      visible: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0,
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
      outline: rgb(style.outlineColor),
      border: rgb(style.borderTopColor),
      boxShadow: style.boxShadow,
      page: rgb(getComputedStyle(document.body).backgroundColor),
    };
  });
}

const isBlue = ([r, g, b]: number[]) => b > r + 24 && b > g + 24;

function contrast(a: number[], b: number[]) {
  const luminance = (rgb: number[]) => {
    const [r, g, bl] = rgb.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** 키보드 초점: 푸른색도 브라우저 기본(auto)도 아닌 2px 외곽선이 바탕과 3:1 이상으로 보여야 합니다(WCAG 1.4.11·2.4.7). */
export async function expectKeyboardRing(page: Page) {
  const style = await focusStyle(page);
  if (!style) return false;
  expect(style, style.name).toMatchObject({ visible: true, outlineStyle: 'solid', outlineWidth: '2px', boxShadow: 'none' });
  expect(isBlue(style.outline), `${style.name}의 외곽선 ${style.outline}`).toBe(false);
  expect(isBlue(style.border), `${style.name}의 테두리 ${style.border}`).toBe(false);
  expect(contrast(style.outline, style.page), `${style.name}의 외곽선 대비`).toBeGreaterThanOrEqual(3);
  return true;
}

/** 마우스·손가락: 초점은 가되 외곽선이 없고 테두리도 푸르지 않아야 합니다. */
export async function expectNoRing(page: Page) {
  const style = await focusStyle(page);
  expect(style?.visible ?? false, `${style?.name}의 외곽선`).toBe(false);
  expect(isBlue(style?.border ?? [0, 0, 0]), `${style?.name}의 테두리`).toBe(false);
}

/** Tab을 여러 번 눌러 닿는 요소마다 초점 표시를 확인하고, 확인한 개수를 돌려줍니다. */
export async function tabThrough(page: Page, times: number) {
  let checked = 0;
  for (let i = 0; i < times; i += 1) {
    await page.keyboard.press('Tab');
    if (await expectKeyboardRing(page)) checked += 1;
  }
  return checked;
}
