import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/**
 * 운영 어드민 공개 데모(pnpm build:admin:demo → pnpm test:admin).
 * 모든 요청을 어드민 주소(localhost:8094) 안으로만 허용해, 인터넷 없이도 내용과 함께 뜨는지 함께 봅니다.
 */
const ORIGIN = 'http://localhost:8094/';

test.beforeEach(async ({ context }) => {
  await context.route((url) => !url.href.startsWith(ORIGIN), (route) => route.abort('internetdisconnected'));
});

/**
 * 진행 중인 유한 애니메이션(떠오르기, 알림이 사라지는 0.8초 등)을 끝까지 돌려, 다 보이거나 완전히 사라진 상태에서 잽니다.
 * 반쯤 투명한 순간의 글자 대비를 재면 실행 속도에 따라 결과가 흔들립니다. 아직 시작하지 않은 애니메이션(사라지기 전 대기)과
 * 끝없는 애니메이션(별 반짝임)은 그대로 두어, 보이는 알림은 그대로 검사합니다.
 */
async function settleAnimations(page: Page) {
  await page.evaluate(() => {
    for (const animation of document.getAnimations()) {
      const timing = animation.effect?.getComputedTiming();
      if (timing && timing.progress !== null && typeof timing.endTime === 'number' && Number.isFinite(timing.endTime)) animation.finish();
    }
  });
}

async function axe(page: Page) {
  // 떠오르는 모션이 끝난 뒤 잽니다.
  await page.waitForTimeout(1300);
  await settleAnimations(page);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target} ${v.nodes[0]?.failureSummary}`)).toEqual([]);
}

async function enter(page: Page) {
  await page.goto('./');
  await page.getByRole('button', { name: '관리자로 둘러보기' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /오늘의 카탈로그/ })).toBeVisible();
}

async function go(page: Page, name: string) {
  const menu = page.getByRole('button', { name: '메뉴' });
  if (await menu.isVisible()) await menu.click();
  await page.getByRole('navigation', { name: '어드민 메뉴' }).getByRole('link', { name, exact: true }).click();
}

test('입장 화면에 데모 안내·초기화 안내가 있고, 인터넷 없이 글꼴과 함께 뜹니다', async ({ page }) => {
  await page.goto('./');
  await expect(page).toHaveTitle('입장 - GAON 어드민');
  await expect(page.getByText('데모 안내')).toBeVisible();
  await expect(page.getByText('데이터 초기화', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: '관리자로 둘러보기' })).toBeVisible();
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, '')))];
  });
  expect(fonts).toEqual(expect.arrayContaining(['Josefin Sans']));
  await axe(page);
});

test('대시보드가 지표와 함께 뜨고 axe 위반이 없습니다', async ({ page }) => {
  await enter(page);
  await expect(page.getByText('공개 곡')).toBeVisible();
  await expect(page.getByRole('heading', { name: '좋아요가 많은 곡' })).toBeVisible();
  await axe(page);
});

test('카탈로그가 앨범 아트와 함께 뜨고 axe 위반이 없습니다', async ({ page }) => {
  await enter(page);
  await go(page, '카탈로그');
  await expect(page).toHaveTitle('음악 카탈로그 - GAON 어드민');
  await expect(page.getByRole('button', { name: '수정 빛 (The Light)' })).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => [...document.images].filter((img) => img.src.includes('/media/art/') && img.complete && img.naturalWidth > 0).length))
    .toBeGreaterThan(0);
  await axe(page);
});

test('TOP 100·사용자·게시 화면이 내용과 함께 뜨고 axe 위반이 없습니다', async ({ page }) => {
  await enter(page);
  await go(page, 'TOP 100');
  await expect(page.getByRole('list', { name: 'TOP 100 순위' }).getByRole('listitem')).toHaveCount(100);
  await axe(page);

  await go(page, '사용자');
  await expect(page.getByRole('table')).toContainText('@example.com');
  await expect(page.getByText('동기화 안 함').first()).toBeVisible();
  await axe(page);

  await go(page, '게시');
  await expect(page.getByRole('heading', { name: '카탈로그가 앱에 닿는 길' })).toBeVisible();
  await axe(page);
});

test('곡을 고치고 숨긴 뒤 게시하면 바뀐 건수와 게시 기록이 남고, 새로 고침해도 유지됩니다', async ({ page }) => {
  await enter(page);
  await go(page, '카탈로그');
  await page.getByRole('searchbox', { name: '곡 검색' }).fill('따뜻한 여름');
  await page.getByRole('button', { name: '수정 따뜻한 여름' }).click();
  const dialog = page.getByRole('dialog', { name: /곡 수정/ });
  await expect(dialog).toBeVisible();
  await dialog.getByLabel('곡 제목').fill('따뜻한 여름 (어드민 수정)');
  await dialog.getByRole('button', { name: '저장' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('status').filter({ hasText: '곡을 저장했습니다' })).toBeAttached();
  await page.getByRole('searchbox', { name: '곡 검색' }).fill('');
  await page.getByRole('button', { name: '숨김 빛 (The Light)' }).click();
  await expect(page.getByRole('button', { name: '숨김 빛 (The Light)', pressed: true })).toBeVisible();

  await go(page, '게시');
  const publish = page.getByRole('button', { name: /^바뀐 \d+건 게시$/ });
  await expect(publish).toBeEnabled();
  await publish.click();
  await expect(page.getByRole('status').filter({ hasText: '1번 게시본을 만들었습니다' })).toBeAttached();
  await expect(page.getByRole('button', { name: '바뀐 내용 없음' })).toBeDisabled();
  await expect(page.getByRole('link', { name: 'catalog.json 내려받기' })).toHaveAttribute('download', 'catalog.json');

  await page.reload();
  await expect(page.getByText('#1')).toBeVisible();
});

test('TOP 100 순서를 키보드로 옮기면 초점이 옮긴 곡의 같은 단추에 남고, 저장 전에 되돌릴 수 있습니다', async ({ page }) => {
  await enter(page);
  await go(page, 'TOP 100');
  const down = page.getByRole('button', { name: '아래로 빛 (The Light)' });
  await down.focus();
  await page.keyboard.press('Enter');
  await expect(down).toBeFocused();
  await expect(page.getByRole('list', { name: 'TOP 100 순위' }).getByRole('listitem').nth(1)).toContainText('빛 (The Light)');
  await expect(page.getByText('저장 안 함', { exact: false })).toBeVisible();
  await page.getByRole('button', { name: '되돌리기' }).click();
  await expect(page.getByRole('button', { name: '순위 저장' })).toBeDisabled();
});

test('데모 데이터 초기화는 한 번 더 묻고, Esc로 닫으면 연 단추로 초점이 돌아갑니다', async ({ page }) => {
  await enter(page);
  const reset = page.getByRole('button', { name: '데모 데이터 초기화' });
  await reset.click();
  const dialog = page.getByRole('dialog', { name: '데모 데이터를 초기화할까요?' });
  await expect(dialog).toBeVisible();
  await axe(page);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(reset).toBeFocused();
  await reset.click();
  await dialog.getByRole('button', { name: '초기화', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: '처음 상태로 되돌렸습니다' })).toBeAttached();
});

test('하위 주소를 바로 열거나 새로 고쳐도 같은 화면이 뜹니다', async ({ page }) => {
  await enter(page);
  await page.goto('catalog/');
  await expect(page.getByRole('heading', { level: 1, name: /모든 곡을/ })).toBeVisible();
  await page.goto('users/');
  await expect(page).toHaveTitle('사용자·보관함 동기화 - GAON 어드민');
});

test('없는 주소는 안내 화면이 뜨고 axe 위반이 없습니다', async ({ page }) => {
  await enter(page);
  await page.goto('no-such-page');
  await expect(page.getByRole('heading', { level: 1, name: '없는 화면입니다' })).toBeVisible();
  await axe(page);
});

test('화면을 옮기면 View Transition으로 바뀌고, 폼 검사에 걸려도 적은 값이 남습니다', async ({ page }) => {
  // 브라우저의 startViewTransition이 몇 번 불렸는지 셉니다(React의 <ViewTransition>이 화면 전환 때 부릅니다).
  await page.addInitScript(() => {
    const counter = window as Window & { __transitions?: number };
    counter.__transitions = 0;
    const original = document.startViewTransition.bind(document);
    document.startViewTransition = ((...args: Parameters<typeof original>) => {
      counter.__transitions = (counter.__transitions ?? 0) + 1;
      return original(...args);
    }) as typeof document.startViewTransition;
  });
  await enter(page);
  const before = await page.evaluate(() => (window as Window & { __transitions?: number }).__transitions ?? 0);
  await go(page, '카탈로그');
  await expect(page).toHaveTitle('음악 카탈로그 - GAON 어드민');
  await expect.poll(() => page.evaluate(() => (window as Window & { __transitions?: number }).__transitions ?? 0)).toBeGreaterThan(before);

  // 폼은 검사에 걸려도 비워지지 않습니다(useActionState를 onSubmit에서 부르는 까닭).
  await page.getByRole('button', { name: '곡 추가' }).click();
  const dialog = page.getByRole('dialog', { name: '곡 추가' });
  await dialog.getByLabel('곡 제목').fill('남아 있어야 하는 제목');
  await dialog.getByRole('button', { name: '저장' }).click();
  await expect(dialog.getByLabel('곡 ID')).toBeFocused();
  await expect(dialog.getByLabel('곡 제목')).toHaveValue('남아 있어야 하는 제목');
});

test('곡 추가에서 FLAC 파일을 고르면 메타데이터로 칸을 채우고, 장르를 고쳐 카탈로그에 등록합니다', async ({ page }) => {
  await enter(page);
  await go(page, '카탈로그');
  await page.getByRole('button', { name: '곡 추가' }).click();
  const dialog = page.getByRole('dialog', { name: '곡 추가' });
  const picker = dialog.getByLabel('음원 파일(FLAC)');

  // FLAC이 아닌 파일은 칸을 건드리지 않고 파일 칸에 오류를 이어 알립니다.
  await picker.setInputFiles('e2e/fixtures/not-flac.flac');
  await expect(dialog.getByText('FLAC 파일이 아니거나 읽을 수 없습니다. .flac 파일을 골라 주세요.')).toBeVisible();
  await expect(picker).toHaveAttribute('aria-invalid', 'true');
  await expect(dialog.getByLabel('곡 제목')).toHaveValue('');

  // 픽스처: 96kHz/24bit 스테레오 6초, TITLE=새벽 산책·ARTIST=유신·GENRE=재즈·TRACKNUMBER=3
  await picker.setInputFiles('e2e/fixtures/local-tagged.flac');
  await expect(dialog.getByLabel('곡 제목')).toHaveValue('새벽 산책');
  await expect(picker).not.toHaveAttribute('aria-invalid', 'true');
  await expect(dialog.getByLabel('곡 ID')).toHaveValue('local-tagged');
  await expect(dialog.getByLabel('가수')).toHaveValue('유신');
  await expect(dialog.getByLabel('장르')).toHaveValue('재즈');
  await expect(dialog.getByLabel('트랙 번호')).toHaveValue('3');
  await expect(dialog.getByLabel('음원 경로')).toHaveValue('audio/local-tagged.flac');
  await expect(dialog.getByLabel('길이(초)')).toHaveValue('6');
  await expect(dialog.getByLabel('샘플레이트')).toHaveValue('96000');
  await expect(dialog.getByLabel('비트 깊이')).toHaveValue('24');
  await expect(dialog.getByRole('status')).toContainText('데모에서는 파일을 저장하지 않습니다.');
  await axe(page);

  await dialog.getByLabel('장르').fill('뉴에이지');
  await dialog.getByLabel('앨범', { exact: true }).selectOption({ index: 1 });
  await dialog.getByRole('button', { name: '저장' }).click();
  await expect(page.getByText('「새벽 산책」 곡을 저장했습니다.').first()).toBeAttached();
  await expect(dialog).toBeHidden();
  // 데모는 이 브라우저에 저장합니다. 새로 열어도 남아 있습니다.
  await expect.poll(() => page.evaluate(() => Object.values({ ...localStorage }).some((value) => value.includes('"local-tagged"') && value.includes('뉴에이지')))).toBe(true);
  // 음원은 흉내만 냅니다. 목록에 들을 것이 없고, 브라우저 저장소(IndexedDB)를 만들지도 않습니다.
  await expect(page.getByRole('button', { name: /^듣기/ })).toHaveCount(0);
  expect(await page.evaluate(async () => (await indexedDB.databases()).length)).toBe(0);
});
