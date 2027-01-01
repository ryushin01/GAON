import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

import { touchDrag } from './support/touch';

/**
 * 인터넷이 끊긴 상태를 흉내 냅니다. 웹 빌드의 주소(baseURL)만 열어 두고 공개 미디어(github.io),
 * 개발용 미디어 서버(localhost:8787), GitHub API, Supabase 등 그 밖의 요청은 모두 막습니다.
 * 앱에 든 데모 카탈로그(public/offline-media)로 모든 화면·주요 상태가 내용·그림·글꼴과 함께 떠야 합니다.
 * 루트 빌드(offline, offline-phone)와 GitHub Pages 하위 경로 빌드(/GAON, pages)에서 함께 돌립니다.
 * 주소는 baseURL 기준의 상대 경로('chart')로 엽니다.
 */
test.beforeEach(async ({ context, baseURL }) => {
  const origin = (baseURL ?? '').replace(/\/?$/, '/');
  await context.route((url) => !url.href.startsWith(origin), (route) => route.abort('internetdisconnected'));
});

const notice = (page: Page) => page.getByRole('status').filter({ hasText: '오프라인 데모' });
const lightRow = (page: Page) => page.getByRole('button', { name: /^빛 \(The Light\) 유신 .*재생$/ }).first();

async function expectNoAxeViolations(page: Page) {
  // 떠오르는 모션이 끝난 뒤 잽니다.
  await page.waitForTimeout(1000);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target} ${v.nodes[0]?.failureSummary}`)).toEqual([]);
}

/** 앱 안의 데모 그림(offline-media의 커버 art·CD 라벨 disc)이 실제로 그려졌는지 셉니다. */
function loadedOfflineImages(page: Page, folder: 'art' | 'disc') {
  return page.evaluate(
    (dir) => [...document.images].filter((img) => img.src.includes(`/offline-media/${dir}/`) && img.complete && img.naturalWidth > 0).length,
    folder,
  );
}

async function loadedFonts(page: Page) {
  return page.evaluate(async () => {
    await document.fonts.ready;
    return [...new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, '')))];
  });
}

test('인터넷 없이도 홈에 데모 목록·커버·CD 라벨·글꼴과 오프라인 안내가 나옵니다', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { name: '빛 (The Light)', level: 2 })).toBeVisible({ timeout: 20_000 });
  await expect(notice(page)).toBeVisible();
  await expect(page.getByText('카탈로그를 불러오지 못했습니다')).toBeHidden();
  await expect.poll(() => loadedOfflineImages(page, 'disc')).toBeGreaterThan(0);
  expect(await loadedFonts(page)).toEqual(expect.arrayContaining(['Lato', 'GaonSans']));
  await expectNoAxeViolations(page);
});

/** 화면마다 오프라인 안내와 내용이 함께 뜨고 axe 위반이 없어야 합니다. */
const SCREENS: { name: string; path: string; ready: (page: Page) => ReturnType<Page['getByRole']>; art?: 'art' | 'disc' }[] = [
  { name: 'TOP 100', path: 'chart', ready: (page) => page.getByText('100곡'), art: 'art' },
  { name: '앨범', path: 'album/bit', ready: (page) => page.getByRole('heading', { name: '빛 (The Light)' }).first(), art: 'art' },
  { name: '청음 행사', path: 'event', ready: (page) => page.getByRole('heading', { name: '들어 볼 아홉 곡' }), art: 'art' },
  { name: '가수', path: `artist/${encodeURIComponent('유신')}`, ready: (page) => page.getByRole('heading', { name: '유신' }).first(), art: 'art' },
  { name: '곡 정보', path: 'track/bit-1', ready: (page) => page.getByRole('heading', { name: '빛 (The Light)' }).first(), art: 'disc' },
  { name: '보관함', path: 'library', ready: (page) => page.getByRole('heading', { name: '보관함' }).first() },
  { name: '검색', path: 'search', ready: (page) => page.getByRole('heading', { name: '검색' }).first() },
  { name: '설정', path: 'settings', ready: (page) => page.getByRole('heading', { name: '설정' }).first() },
  { name: '없는 플레이리스트', path: 'playlist/none', ready: (page) => page.getByText('플레이리스트를 찾을 수 없습니다') },
];

for (const screen of SCREENS) {
  test(`인터넷 없이도 ${screen.name} 화면이 내용과 함께 뜨고 axe 위반이 없습니다`, async ({ page }) => {
    await page.goto(screen.path);
    await expect(screen.ready(page)).toBeVisible({ timeout: 20_000 });
    await expect(notice(page)).toBeVisible();
    const folder = screen.art;
    if (folder) await expect.poll(() => loadedOfflineImages(page, folder)).toBeGreaterThan(0);
    await expectNoAxeViolations(page);
  });
}

test('인터넷 없이 새로 고침을 눌러도 데모 목록이 그대로 있고 결과를 알립니다', async ({ page }) => {
  await page.goto('chart');
  await expect(lightRow(page)).toBeVisible({ timeout: 20_000 });
  await page.getByRole('button', { name: '새로 고침' }).click();
  await expect(page.getByRole('status').filter({ hasText: '새로 고쳤습니다.' })).toBeAttached({ timeout: 20_000 });
  await expect(lightRow(page)).toBeVisible();
  await expect(notice(page)).toBeVisible();
  await expectNoAxeViolations(page);
});

test.describe('터치 화면', () => {
  test.use({ hasTouch: true });

  test('인터넷 없이 터치로 당겨도 데모 목록이 그대로 있고 결과를 알립니다', async ({ page }) => {
    await page.goto('chart');
    await expect(lightRow(page)).toBeVisible({ timeout: 20_000 });
    await touchDrag(page, 240);
    await expect(page.getByRole('status').filter({ hasText: '새로 고쳤습니다.' })).toBeAttached({ timeout: 20_000 });
    await expect(lightRow(page)).toBeVisible();
    await expect(notice(page)).toBeVisible();
  });
});

test('인터넷 없이도 없는 주소는 안내 화면이 뜹니다', async ({ page }) => {
  await page.goto('no-such-page');
  await expect(page.getByText('찾을 수 없는 페이지입니다')).toBeVisible({ timeout: 20_000 });
  await expectNoAxeViolations(page);
});

test('인터넷 없이도 보관함의 모든 탭이 빈 상태 안내와 함께 뜹니다', async ({ page }) => {
  await page.goto('library');
  await expect(notice(page)).toBeVisible({ timeout: 20_000 });
  const tabs: [string, string][] = [
    ['좋아요', '좋아요한 곡이 없습니다'],
    ['최근 재생', '최근 들은 곡이 없습니다'],
    ['많이 들은 곡', '아직 들은 곡이 없습니다'],
    ['플레이리스트', '플레이리스트가 없습니다'],
    ['내 FLAC', '가져온 FLAC이 없습니다'],
    ['오프라인', '오프라인으로 저장한 곡이 없습니다'],
  ];
  for (const [tab, empty] of tabs) {
    await page.getByRole('button', { name: tab, exact: true }).click();
    await expect(page.getByText(empty)).toBeVisible();
  }
  await expectNoAxeViolations(page);
});

test('인터넷 없이도 검색 결과와 결과 없음 안내가 나옵니다', async ({ page }) => {
  await page.goto('search');
  const box = page.getByRole('searchbox').or(page.getByRole('textbox')).first();
  await box.fill('유신');
  await expect(lightRow(page)).toBeVisible({ timeout: 20_000 });
  await expect.poll(() => loadedOfflineImages(page, 'art')).toBeGreaterThan(0);
  await expectNoAxeViolations(page);
  await box.fill('없는노래제목qq');
  await expect(page.getByText(/찾지 못했|결과가 없/).first()).toBeVisible();
});

test('인터넷 없이도 앱에 든 데모 곡을 재생하고 플레이어 화면을 엽니다', async ({ page }) => {
  await page.goto('chart');
  await lightRow(page).click();
  await page.getByRole('button', { name: /플레이어 열기/ }).click();
  const slider = page.getByRole('slider', { name: '재생 위치' });
  await expect.poll(async () => Number(await slider.getAttribute('aria-valuenow')), { timeout: 15_000 }).toBeGreaterThan(0);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('빛 (The Light)');
  await expect.poll(() => loadedOfflineImages(page, 'disc')).toBeGreaterThan(0);
  await expectNoAxeViolations(page);
});

test('인터넷 없이 앱에 없는 곡을 고르면 멈춘 채로 두지 않고 불러오지 못했다고 알립니다', async ({ page }) => {
  await page.goto('chart');
  await page.getByRole('button', { name: /^따뜻한 여름 .*재생$/ }).first().click();
  await expect(page.getByRole('alert').filter({ hasText: '곡을 불러오지 못했습니다' }).first()).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: /플레이어 열기/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('따뜻한 여름');
  await expect(page.getByRole('alert').filter({ hasText: '곡을 불러오지 못했습니다' }).first()).toBeVisible();
  await expectNoAxeViolations(page);
});

test('인터넷 없이도 플레이리스트를 만들고 곡을 담아 엽니다', async ({ page }) => {
  await page.goto('library');
  await page.getByRole('button', { name: '플레이리스트', exact: true }).click();
  await page.getByRole('textbox', { name: '새 플레이리스트 이름' }).fill('오프라인 목록');
  await page.getByRole('button', { name: '만들기' }).click();
  await page.getByRole('link', { name: /오프라인 목록/ }).click();
  await expect(page.getByRole('heading', { name: '오프라인 목록' }).first()).toBeVisible({ timeout: 20_000 });
  await expectNoAxeViolations(page);
});

test('로그인 서버 없이 데모로 로그인합니다', async ({ page }) => {
  await page.goto('settings');
  await page.getByRole('button', { name: 'GitHub로 로그인 (데모)' }).click();
  await expect(page.getByText('데모 사용자 · GitHub 데모 로그인 중입니다.')).toBeVisible();
  await expectNoAxeViolations(page);
});

test('다크 테마에서도 오프라인 안내가 있는 화면에 axe 위반이 없습니다', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('chart');
  await expect(notice(page)).toBeVisible({ timeout: 20_000 });
  await expectNoAxeViolations(page);
});
