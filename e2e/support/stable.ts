import type { Page } from '@playwright/test';

/** 시각 회귀 기준 이미지는 Linux CI 결과물만 씁니다. 다른 운영체제는 글꼴 렌더링이 달라 화면 비교를 건너뜁니다. */
export const COMPARE_SCREENSHOTS = process.platform === 'linux';

/**
 * 화면을 매번 같게 그립니다. 날짜를 고정하고, 별 배치처럼 Math.random으로 정하는 장식을 같은 씨앗으로 만듭니다.
 * 애니메이션은 toHaveScreenshot의 animations: 'disabled'와 reducedMotion: 'reduce'로 멈춥니다.
 */
export async function stabilize(page: Page) {
  await page.clock.setFixedTime(new Date('2026-11-27T12:00:00+09:00'));
  await page.addInitScript(() => {
    let seed = 20261127;
    Math.random = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  });
}

/** 글꼴과 그림이 다 그려질 때까지 기다립니다. */
export async function settle(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].filter((img) => !img.complete && img.loading !== 'lazy').map((img) => new Promise((resolve) => {
      img.addEventListener('load', resolve, { once: true });
      img.addEventListener('error', resolve, { once: true });
    })));
  });
  await page.waitForTimeout(500);
}
