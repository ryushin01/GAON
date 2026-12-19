import { existsSync, readFileSync } from 'node:fs';

import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { z } from 'zod';

import { COMPARE_SCREENSHOTS, settle, stabilize } from './support/stable';

/**
 * Storybook의 모든 스토리를 axe로 검사하고(위반이 있으면 실패), Linux CI에서는 기준 이미지와 비교합니다(pnpm test:visual).
 * 먼저 pnpm build:storybook이 필요합니다. 스토리 목록은 빌드 결과의 index.json에서 읽습니다.
 */
const INDEX = 'storybook-static/index.json';
const indexSchema = z.object({ entries: z.record(z.string(), z.object({ id: z.string(), type: z.string(), title: z.string(), name: z.string() })) });
const stories = existsSync(INDEX) ? Object.values(indexSchema.parse(JSON.parse(readFileSync(INDEX, 'utf8'))).entries).filter((e) => e.type === 'story') : [];

// 환경 조건부 건너뜀: 검사할 스토리 목록이 빌드 결과에만 있습니다. pnpm check와 CI는 build:storybook 뒤에 돌리므로 그때는 건너뛰지 않습니다.
test.skip(stories.length === 0, 'storybook-static이 없으면 건너뜁니다(pnpm build:storybook).');

for (const story of stories) {
  test(`${story.title} / ${story.name}: axe 위반이 없고 기준 이미지와 같습니다`, async ({ page }) => {
    await stabilize(page);
    await page.goto(`iframe.html?id=${story.id}&viewMode=story`);
    // 스토리를 그리면 Storybook이 body에 sb-show-main을 붙입니다(글자 없는 부품·대화상자처럼 root 밖에 그리는 것도 있음).
    await page.waitForFunction(() => document.body.classList.contains('sb-show-main') || document.body.classList.contains('sb-show-errordisplay'), null, { timeout: 20_000 });
    await expect(page.locator('#error-message')).toBeHidden();
    await settle(page);
    // 스토리는 화면 조각이라 문서 단위 규칙(랜드마크·h1)은 빼고 봅니다. 숨겨 둔 Storybook 안내 영역은 axe가 건너뜁니다.
    const { violations } = await new AxeBuilder({ page })
      .disableRules(['region', 'landmark-one-main', 'page-has-heading-one'])
      .analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target} ${v.nodes[0]?.failureSummary}`)).toEqual([]);
    if (COMPARE_SCREENSHOTS) await expect(page).toHaveScreenshot(`${story.id}.png`);
  });
}
