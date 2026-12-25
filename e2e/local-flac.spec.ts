import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/**
 * 내 FLAC 등록: 기기의 FLAC을 골라 곡 정보(장르 등)를 정해 등록하고, 재생·검색·수정·삭제합니다.
 * 픽스처 e2e/fixtures/local-tagged.flac은 96kHz/24bit 스테레오 무음 6초에 태그(TITLE=새벽 산책, ARTIST=유신,
 * ALBUM=내 서랍, GENRE=재즈, DATE=2026, TRACKNUMBER=3)를 넣은 2KB 파일이고, not-flac.flac은 이름만 FLAC인 글자 파일입니다.
 */
const FLAC = 'e2e/fixtures/local-tagged.flac';
const NOT_FLAC = 'e2e/fixtures/not-flac.flac';
const ROW = /^새벽 산책 유신 .*재생$/;

async function openLocalTab(page: Page) {
  await page.goto('/library');
  await page.getByRole('button', { name: '내 FLAC', exact: true }).click();
}

// 파일 고르기 창이 뜨면 파일을 넣습니다(웹은 숨은 <input type="file">을 누릅니다).
async function chooseFiles(page: Page, files: string[]) {
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: '기기에서 FLAC 가져오기' }).click();
  await (await chooser).setFiles(files);
}

test('기기의 FLAC을 골라 장르를 정해 등록하면 목록·재생·검색에 나오고, 새로 고쳐도 남고, 고치고 지울 수 있습니다', async ({ page }) => {
  await openLocalTab(page);
  await expect(page.getByText('가져온 FLAC이 없습니다')).toBeVisible();
  await chooseFiles(page, [FLAC, NOT_FLAC]);

  // FLAC 메타데이터로 칸이 미리 채워집니다.
  const dialog = page.getByRole('dialog', { name: '곡 정보 입력' });
  await expect(dialog.getByRole('heading', { name: '곡 정보 입력' })).toBeVisible();
  await expect(dialog.getByLabel('제목', { exact: true })).toHaveValue('새벽 산책');
  await expect(dialog.getByLabel('가수', { exact: true })).toHaveValue('유신');
  await expect(dialog.getByLabel('앨범', { exact: true })).toHaveValue('내 서랍');
  await expect(dialog.getByLabel('장르', { exact: true })).toHaveValue('재즈');
  await expect(dialog.getByLabel('발매 연도', { exact: true })).toHaveValue('2026');
  await expect(dialog.getByLabel('트랙 번호', { exact: true })).toHaveValue('3');
  await expect(dialog.getByText('FLAC 24bit/96kHz · 0:06')).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);

  // 제목을 비우면 저장하지 않고 오류를 알리며 그 칸으로 초점을 옮깁니다.
  await dialog.getByLabel('제목', { exact: true }).fill('');
  await dialog.getByRole('button', { name: '저장', exact: true }).click();
  await expect(dialog.getByRole('alert').filter({ hasText: '제목이 비어 있습니다. 곡 제목을 입력해 주세요.' })).toBeVisible();
  await expect(dialog.getByLabel('제목', { exact: true })).toBeFocused();
  await dialog.getByLabel('제목', { exact: true }).fill('새벽 산책');

  // 장르는 카탈로그의 장르에서 고르거나 직접 적습니다.
  const firstGenre = dialog.getByRole('group', { name: '장르 고르기' }).getByRole('button').first();
  const picked = (await firstGenre.innerText()).trim();
  await firstGenre.click();
  await expect(dialog.getByLabel('장르', { exact: true })).toHaveValue(picked);
  await expect(firstGenre).toHaveAttribute('aria-pressed', 'true');
  await dialog.getByLabel('장르', { exact: true }).fill('앰비언트 재즈');
  await dialog.getByRole('button', { name: '저장', exact: true }).click();

  // FLAC이 아닌 파일은 거르고 이름을 알립니다.
  await expect(page.getByRole('alert').filter({ hasText: '1곡을 가져왔습니다. FLAC이 아니거나 읽을 수 없는 파일: not-flac.flac' })).toBeVisible();
  await expect(page.getByRole('button', { name: ROW })).toBeVisible();

  // 기존 곡과 똑같이 재생됩니다.
  await page.getByRole('button', { name: ROW }).click();
  await page.getByRole('button', { name: /플레이어 열기/ }).click();
  const slider = page.getByRole('slider', { name: '재생 위치' });
  await expect.poll(async () => Number(await slider.getAttribute('aria-valuenow')), { timeout: 15_000 }).toBeGreaterThan(0);

  // 새로 열어도(새로 고침) 남아 있고, 정한 장르로 검색됩니다.
  await page.goto('/search');
  await page.getByRole('searchbox').fill('앰비언트 재즈');
  await expect(page.getByRole('button', { name: ROW })).toBeVisible();
  await openLocalTab(page);
  await expect(page.getByRole('button', { name: ROW })).toBeVisible();

  // 등록한 뒤에도 곡 정보를 고칩니다.
  await page.getByRole('button', { name: '새벽 산책 더보기' }).click();
  await page.getByRole('button', { name: '곡 정보 수정' }).click();
  const edit = page.getByRole('dialog', { name: '곡 정보 수정' });
  await expect(edit.getByLabel('장르', { exact: true })).toHaveValue('앰비언트 재즈');
  await edit.getByLabel('제목', { exact: true }).fill('밤 산책');
  await edit.getByLabel('가수', { exact: true }).fill('유신, 윤슬');
  await edit.getByRole('button', { name: '저장', exact: true }).click();
  await expect(page.getByRole('button', { name: /^밤 산책 유신, 윤슬 .*재생$/ })).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: '내 FLAC', exact: true }).click();
  await expect(page.getByRole('button', { name: /^밤 산책 유신, 윤슬 .*재생$/ })).toBeVisible();

  // 지우면 목록에서 사라집니다.
  await page.getByRole('button', { name: '밤 산책 더보기' }).click();
  await page.getByRole('button', { name: '보관함에서 삭제' }).click();
  await page.getByRole('dialog', { name: '밤 산책 삭제' }).getByRole('button', { name: '삭제', exact: true }).click();
  await expect(page.getByText('가져온 FLAC이 없습니다')).toBeVisible();
});

test('여러 곡을 고르면 차례로 묻고, 남은 곡은 읽은 정보 그대로 저장하거나 취소할 수 있습니다', async ({ page }) => {
  await openLocalTab(page);
  // 같은 내용의 파일을 이름만 달리해 두 개 고릅니다(이름이 다르면 다른 곡으로 봅니다).
  const buffer = await import('node:fs').then((fs) => fs.readFileSync(FLAC));
  const pick = async () => {
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: '기기에서 FLAC 가져오기' }).click();
    await (await chooser).setFiles([
      { name: 'one.flac', mimeType: 'audio/flac', buffer },
      { name: 'two.flac', mimeType: 'audio/flac', buffer },
    ]);
  };
  await pick();
  const dialog = page.getByRole('dialog', { name: '곡 정보 입력' });
  await expect(dialog.getByText('1 / 2 · FLAC 24bit/96kHz · 0:06')).toBeVisible();
  // 취소하면 아무것도 가져오지 않습니다.
  await dialog.getByRole('button', { name: '취소', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: '0곡을 가져왔습니다. 2곡은 가져오지 않았습니다.' })).toBeVisible();
  await expect(page.getByText('가져온 FLAC이 없습니다')).toBeVisible();

  await pick();
  await dialog.getByRole('button', { name: '남은 2곡 그대로 저장' }).click();
  await expect(page.getByRole('status').filter({ hasText: '2곡을 가져왔습니다.' })).toBeVisible();
  await expect(page.getByRole('button', { name: ROW })).toHaveCount(2);
});
