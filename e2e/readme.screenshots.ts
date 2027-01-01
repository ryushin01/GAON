import { readFileSync } from 'node:fs';

import { expect, type Page, test } from '@playwright/test';

/**
 * README 화면 촬영 (pnpm screenshots). 결과: docs/images/*.jpg
 * 먼저 가상 음원을 만들고 웹과 어드민 데모를 빌드합니다:
 *   python scripts/generate-media.py public-media && EXPO_PUBLIC_MEDIA_BASE_URL=http://localhost:8787 pnpm build:web && pnpm build:admin:demo
 * 기본 포트(웹 8081·미디어 8787·어드민 8094)가 쓰이고 있으면 멈춥니다. SCREENSHOT_WEB_PORT·SCREENSHOT_MEDIA_PORT·SCREENSHOT_ADMIN_PORT로
 * 바꾸거나(미디어 포트는 빌드할 때의 EXPO_PUBLIC_MEDIA_BASE_URL과 같게), 내가 띄운 서버가 맞으면 SCREENSHOT_REUSE_SERVER=1을 줍니다.
 * 곡·가수는 모두 가상 데이터입니다. 평소 E2E에는 들어가지 않습니다(SCREENSHOTS=1일 때만 프로젝트가 생김).
 */
const OUT = 'docs/images';

const homeReady = (page: Page) => page.getByRole('heading', { name: '빛 (The Light)', level: 2 });

/** 홈의 인트로(숫자가 100까지 오른 뒤 흐려짐)가 다 끝난 뒤에 찍습니다. 끝나기 전에는 메뉴 자리에 「재생 준비 중」이 보입니다. */
async function introDone(page: Page) {
  await expect(homeReady(page)).toBeVisible();
  await expect(page.getByText('재생 준비 중')).toHaveCount(0, { timeout: 15_000 });
  await page.waitForTimeout(800);
}

async function shoot(page: Page, name: string) {
  // 음원을 받는 화면은 네트워크가 쉬지 않으므로 5초까지만 기다립니다.
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
  // 재생 중에는 글꼴 준비 신호가 늦을 수 있어 3초까지만 기다립니다.
  await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 3000))]));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${OUT}/${name}.jpg`, type: 'jpeg', quality: 82 });
}

/** 1위 곡을 재생해 재생 중 표시와 미니 플레이어가 보이게 합니다. */
async function playFirst(page: Page) {
  await page.getByRole('button', { name: /^빛 \(The Light\) 유신 .*재생$/ }).first().click();
  await page.waitForTimeout(1500);
}

/** 재생을 멈춥니다(재생 위치가 화면마다 달라지지 않게). */
async function pause(page: Page) {
  await page.getByRole('button', { name: '일시정지' }).first().click({ timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(500);
}

/** 미니 플레이어로 플레이어 화면을 엽니다. 주소로 바로 열면 재생 상태가 없어 홈으로 돌아갑니다. */
async function openPlayer(page: Page) {
  await page.getByRole('button', { name: /플레이어 열기$/ }).click();
  await page.waitForURL('**/player');
  await page.waitForTimeout(1500);
}

test.describe('넓은 화면', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('홈·TOP 100·플레이어·곡 정보', async ({ page }) => {
    test.setTimeout(180_000);
    await page.goto('/');
    await introDone(page);
    await shoot(page, 'home');

    await page.goto('/chart');
    await expect(page.getByRole('heading', { name: /TOP 100/ }).first()).toBeVisible();
    await shoot(page, 'top100');

    await playFirst(page);
    await openPlayer(page);
    await pause(page);
    await shoot(page, 'player');

    await page.goto('/track/bit-1');
    await shoot(page, 'track');

    await page.goto('/album/bit');
    await expect(page.getByRole('heading', { name: '빛 (The Light)', level: 1 })).toBeVisible();
    await shoot(page, 'album');

    await page.goto('/search');
    await page.getByRole('searchbox').fill('ㅂ');
    await expect(page.getByRole('heading', { name: /^곡 \d+개$/ })).toBeVisible();
    // 입력 칸의 초점 테두리가 찍히지 않게 초점을 뗍니다.
    await page.getByRole('searchbox').blur();
    await shoot(page, 'search');
  });

  test('청음 행사와 그 안의 공간', async ({ page }) => {
    // 창 없는 브라우저는 그래픽 가속 없이 그려 공간을 준비하는 데 오래 걸립니다.
    test.setTimeout(300_000);
    await page.goto('/event');
    await expect(page.getByRole('heading', { name: '들어 볼 아홉 곡' })).toBeVisible();
    await shoot(page, 'event');
    await page.getByRole('button', { name: /공간으로 들어가기/ }).click();
    const space = page.getByRole('dialog', { name: 'GAON 청음 행사' });
    await space.getByRole('button', { name: '[ 여기를 눌러 들어가기 ]' }).filter({ visible: true }).click({ timeout: 120_000 });
    await expect(space.getByText('어서 오세요')).toBeVisible({ timeout: 60_000 });
    await page.waitForTimeout(8000);
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(15_000);
    await page.screenshot({ path: `${OUT}/event-space.jpg`, type: 'jpeg', quality: 82 });
    await space.getByRole('button', { name: '견줘 듣기' }).filter({ visible: true }).first().click();
    await expect(page.locator('[data-gaon-compare]').getByRole('button', { name: '멈춤' })).toBeVisible({ timeout: 30_000 });
    await page.waitForTimeout(3000);
    await page.screenshot({ path: `${OUT}/event-compare.jpg`, type: 'jpeg', quality: 82 });
  });

  test('가사 맞추기', async ({ page }) => {
    test.setTimeout(120_000);
    // 지어낸 가사입니다. 앞 다섯 줄만 시각이 있어 맞춘 줄과 맞출 줄이 함께 보입니다.
    const lines = ['골목 끝 작은 불빛이', '천천히 숨을 고르고', '젖은 우산을 접으면', '', '우리는 다시 걸어가', '아무도 없는 거리에', '낮은 노래가 남아서', '새벽을 불러오네'];
    const lrc = lines.map((line, i) => (i < 5 ? `[00:${String(i * 3).padStart(2, '0')}.00]${line}` : line)).join('\n');
    await page.goto('/library');
    await page.getByRole('button', { name: '내 FLAC', exact: true }).click();
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: '기기에서 FLAC 가져오기' }).click();
    await (await chooser).setFiles([
      { name: '노래.flac', mimeType: 'audio/flac', buffer: readFileSync('public-media/audio/glass-city-1.flac') },
      { name: '노래.lrc', mimeType: 'text/plain', buffer: Buffer.from(lrc) },
    ]);
    await page.getByRole('dialog').getByRole('button', { name: '저장', exact: true }).click();
    await page.getByRole('button', { name: /^네온 레인 .*재생$/ }).filter({ visible: true }).first().click();
    await openPlayer(page);
    await page.waitForTimeout(2000);
    await pause(page);
    await page.getByRole('button', { name: '가사 시각 고치기' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await shoot(page, 'lyrics-sync');
  });
});

test.describe('다크 테마', () => {
  test.use({ viewport: { width: 1280, height: 800 }, colorScheme: 'dark' });

  test('TOP 100과 설정', async ({ page }) => {
    test.setTimeout(180_000);
    await page.goto('/chart');
    await expect(page.getByRole('heading', { name: /TOP 100/ }).first()).toBeVisible();
    await playFirst(page);
    await pause(page);
    await shoot(page, 'dark-top100');
    await page.goto('/settings');
    await shoot(page, 'dark-settings');
  });
});

test.describe('모바일', () => {
  test.use({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });

  test('홈·TOP 100·플레이어·보관함', async ({ page }) => {
    test.setTimeout(180_000);
    await page.goto('/');
    await introDone(page);
    await shoot(page, 'mobile-home');

    await page.goto('/chart');
    await expect(page.getByRole('heading', { name: /TOP 100/ }).first()).toBeVisible();
    await playFirst(page);
    await pause(page);
    await shoot(page, 'mobile-top100');

    await openPlayer(page);
    await shoot(page, 'mobile-player');

    await page.goto('/library');
    await page.getByRole('button', { name: /내 FLAC/ }).click({ timeout: 5000 }).catch(() => {});
    await shoot(page, 'mobile-library');

    // 내 FLAC 등록: 작은 FLAC 픽스처를 골라 메타데이터로 채워진 곡 정보 창을 찍습니다.
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: '기기에서 FLAC 가져오기' }).click();
    await (await chooser).setFiles('e2e/fixtures/local-tagged.flac');
    await expect(page.getByRole('dialog', { name: '곡 정보 입력' })).toBeVisible();
    await shoot(page, 'mobile-flac-register');
  });
});

/** 운영 어드민 공개 데모(dist-admin, /GAON/admin/)의 화면입니다. 데모 관리자로 들어가 찍습니다. */
// 포트는 playwright.config.ts와 같은 환경 변수(SCREENSHOT_ADMIN_PORT)를 따릅니다.
const ADMIN = `http://localhost:${process.env.SCREENSHOT_ADMIN_PORT ?? 8094}/GAON/admin/`;

/** 차례로 떠오르는 등장 효과(최대 약 2초)가 끝난 뒤에 찍습니다. */
async function shootAdmin(page: Page, name: string) {
  await page.waitForTimeout(2200);
  await shoot(page, name);
}

async function enterAdmin(page: Page) {
  await page.goto(ADMIN);
  await page.getByRole('button', { name: '관리자로 둘러보기' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('카탈로그');
}

test.describe('운영 어드민', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('입장·대시보드·카탈로그·TOP 100·사용자·게시', async ({ page }) => {
    test.setTimeout(180_000);
    await page.goto(ADMIN);
    await expect(page.getByRole('button', { name: '관리자로 둘러보기' })).toBeVisible();
    await shootAdmin(page, 'admin-entry');

    await enterAdmin(page);
    await shootAdmin(page, 'admin-dashboard');

    await page.goto(`${ADMIN}catalog/`);
    await expect(page.getByRole('table')).toBeVisible();
    await shootAdmin(page, 'admin-catalog');

    // 곡 추가 창에서 FLAC 픽스처를 골라 메타데이터로 칸이 채워진 모습을 찍습니다.
    await page.getByRole('button', { name: '곡 추가' }).click();
    const trackForm = page.getByRole('dialog', { name: '곡 추가' });
    await trackForm.getByLabel('음원 파일(FLAC)').setInputFiles('e2e/fixtures/local-tagged.flac');
    await expect(trackForm.getByLabel('곡 제목')).toHaveValue('새벽 산책');
    await shootAdmin(page, 'admin-track-flac');

    await page.goto(`${ADMIN}chart/`);
    await expect(page.getByRole('list', { name: 'TOP 100 순위' })).toBeVisible();
    await shootAdmin(page, 'admin-chart');

    await page.goto(`${ADMIN}users/`);
    await expect(page.getByRole('table')).toBeVisible();
    await shootAdmin(page, 'admin-users');

    await page.goto(`${ADMIN}publish/`);
    await expect(page.getByRole('heading', { name: '게시 기록' })).toBeVisible();
    await shootAdmin(page, 'admin-publish');
  });
});

test.describe('운영 어드민(모바일)', () => {
  test.use({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });

  test('입장·카탈로그', async ({ page }) => {
    test.setTimeout(180_000);
    await page.goto(ADMIN);
    await expect(page.getByRole('button', { name: '관리자로 둘러보기' })).toBeVisible();
    await shootAdmin(page, 'admin-mobile-entry');

    await enterAdmin(page);
    await page.goto(`${ADMIN}catalog/`);
    await expect(page.getByRole('table')).toBeVisible();
    await shootAdmin(page, 'admin-mobile-catalog');
  });
});
