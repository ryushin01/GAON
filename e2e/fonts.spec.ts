import { expect, test, type Page, type Response } from '@playwright/test';

/**
 * 웹 글꼴(영문 Lexend, 한글 GaonSans)이 앱의 기본 경로에서 받아지는지 봅니다.
 * 루트(localhost, PC 앱)와 GitHub Pages 하위 경로(/GAON, pnpm test:pages) 모두에서 돌립니다.
 */
const STYLESHEETS = ['fonts/lexend.css', 'fonts/gaon-sans.css', 'fonts/gaon-sans-rest.css'];

function watchFontResponses(page: Page) {
  const responses: Response[] = [];
  page.on('response', (response) => {
    if (new URL(response.url()).pathname.includes('/fonts/')) responses.push(response);
  });
  return responses;
}

/** 실제로 받아서 쓸 수 있게 된 글꼴 이름들 */
function loadedFamilies(page: Page) {
  return page.evaluate(async () => {
    await document.fonts.ready;
    return [...new Set([...document.fonts].filter((face) => face.status === 'loaded').map((face) => face.family.replace(/["']/g, '')))].sort();
  });
}

test('글꼴 CSS와 파일을 앱의 기본 경로에서 받아 Lexend와 GaonSans로 그립니다', async ({ page }) => {
  const responses = watchFontResponses(page);
  await page.goto('./');
  const base = new URL('./', page.url());
  const heading = page.getByRole('heading', { name: '빛 (The Light)', level: 2 });
  await expect(heading).toBeVisible({ timeout: 20_000 });

  // 나머지 한글 조각(gaon-sans-rest.css)은 페이지를 다 받고 1초 뒤 한가할 때 붙습니다.
  const stylesheetUrls = STYLESHEETS.map((path) => new URL(path, base).href);
  await expect.poll(() => stylesheetUrls.filter((url) => responses.some((response) => response.url() === url)).length, { timeout: 15_000 }).toBe(STYLESHEETS.length);
  for (const url of stylesheetUrls) {
    const response = responses.find((item) => item.url() === url);
    expect(response?.status(), url).toBe(200);
    expect(response?.headers()['content-type'], url).toContain('text/css');
  }

  await expect.poll(() => loadedFamilies(page), { timeout: 15_000 }).toEqual(expect.arrayContaining(['GaonSans', 'Lexend']));
  // 받은 글꼴 파일(woff2)도 모두 기본 경로 아래에서 200으로 옵니다.
  const fontFiles = responses.filter((response) => response.url().endsWith('.woff2'));
  expect(fontFiles.length).toBeGreaterThan(0);
  expect(fontFiles.filter((response) => response.status() !== 200 || !response.url().startsWith(base.href)).map((response) => `${response.status()} ${response.url()}`)).toEqual([]);

  // 화면 글자는 받은 글꼴을 첫 순서로 씁니다.
  const family = await heading.evaluate((element) => getComputedStyle(element).fontFamily);
  expect(family.split(',')[0].replace(/["']/g, '').trim()).toBe('Lexend');
  expect(await page.evaluate(() => document.fonts.check('16px Lexend') && document.fonts.check('16px GaonSans', '가온'))).toBe(true);
});
