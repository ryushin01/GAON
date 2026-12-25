import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/**
 * 음원을 이 기기에 저장하는 어드민(pnpm admin:local)의 흐름입니다(pnpm test:admin이 함께 돌림).
 * 실제 브라우저의 IndexedDB와 재생을 쓰고, 처음부터 끝까지 밖으로 나가거나 데이터를 보내는 요청이 없는지 봅니다.
 */
const ORIGIN = 'http://localhost:8095/';

async function axe(page: Page) {
  // 떠오르는 모션이 끝난 뒤 잽니다.
  await page.waitForTimeout(1300);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target} ${v.nodes[0]?.failureSummary}`)).toEqual([]);
}

test('곡에 올린 FLAC을 이 기기에만 저장해 듣고, 바꾸고, 빼며 밖으로 보내지 않습니다', async ({ page }) => {
  const sent: string[] = [];
  const refused: string[] = [];
  page.on('request', (request) => {
    const url = request.url();
    if (!url.startsWith(ORIGIN) && !url.startsWith('blob:') && !url.startsWith('data:')) sent.push(`밖으로: ${url}`);
    if (request.method() !== 'GET' || request.postDataBuffer()) sent.push(`${request.method()} ${url}`);
  });
  page.on('console', (message) => {
    if (message.text().includes('Content Security Policy')) refused.push(message.text());
  });

  await page.goto('./');
  await page.getByRole('button', { name: '관리자로 둘러보기' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /오늘의 카탈로그/ })).toBeVisible();
  await page.goto('catalog/');
  await page.getByRole('button', { name: '곡 추가' }).click();
  const add = page.getByRole('dialog', { name: '곡 추가' });
  await expect(add.getByText(/이 기기에만 저장되며 다른 기기와 앱 이용자에게는 들리지 않습니다/)).toBeVisible();
  await add.getByLabel('음원 파일(FLAC)').setInputFiles('e2e/fixtures/local-tagged.flac');
  await expect(add.getByRole('status')).toContainText('저장하면 이 기기에 저장합니다.');
  // 저장하기 전에 고른 파일을 들어 봅니다(키보드).
  await add.getByRole('button', { name: '듣기 local-tagged.flac' }).press('Enter');
  await expect(add.getByRole('button', { name: '멈춤 local-tagged.flac' })).toBeVisible();
  await add.getByRole('button', { name: '멈춤 local-tagged.flac' }).press('Enter');
  await axe(page);
  await add.getByLabel('앨범', { exact: true }).selectOption({ index: 1 });
  await add.getByRole('button', { name: '저장' }).click();
  await expect(add).toBeHidden();

  // 앞에서 맨 아래의 저장을 눌렀어도 다음 창은 맨 위에서 열려, 음원 칸이 바로 보입니다.
  await page.getByRole('searchbox', { name: '곡 검색' }).fill('local-tagged');
  await page.getByRole('button', { name: '수정 새벽 산책' }).click();
  const edit = page.getByRole('dialog', { name: /곡 수정/ });
  await expect(edit.getByLabel('음원 파일(FLAC)')).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(edit).toBeHidden();

  // 새로 고쳐도 남아 있고, 목록에서 끝까지(6초) 재생되면 단추가 「듣기」로 돌아옵니다.
  await page.reload();
  await page.getByRole('searchbox', { name: '곡 검색' }).fill('local-tagged');
  await expect(page.getByText('이 기기에 음원 있음')).toBeVisible();
  await page.getByRole('button', { name: '듣기 새벽 산책' }).click();
  await expect(page.getByRole('button', { name: '멈춤 새벽 산책' })).toBeVisible();
  await page.waitForTimeout(3000);
  await expect(page.getByRole('button', { name: '멈춤 새벽 산책' })).toBeVisible();
  await expect(page.getByRole('button', { name: '듣기 새벽 산책' })).toBeVisible({ timeout: 10_000 });
  await axe(page);

  // 게시하기 전에 공개 음원이 생기지 않는다고 알립니다.
  await page.goto('publish/');
  await expect(page.getByText('이 기기에만 있는 음원 1곡')).toBeVisible();
  await expect(page.getByRole('button', { name: /^바뀐 \d+건 게시$/ })).toHaveAccessibleDescription(/공개 음원이 생기지 않습니다/);
  await axe(page);
  await page.getByRole('button', { name: /^바뀐 \d+건 게시$/ }).click();
  await expect(page.getByRole('status').filter({ hasText: '게시본을 만들었습니다' })).toBeAttached();

  // 다른 파일로 바꾼 뒤 뺍니다.
  await page.goto('catalog/');
  await page.getByRole('searchbox', { name: '곡 검색' }).fill('local-tagged');
  await page.getByRole('button', { name: '수정 새벽 산책' }).click();
  await edit.getByLabel('음원 파일(FLAC)').setInputFiles('public/offline-media/audio/bit-1.flac');
  await expect(edit.getByRole('status')).toContainText('이 파일로 바꿉니다');
  await edit.getByLabel('곡 제목').fill('바꾼 음원');
  await edit.getByRole('button', { name: '저장' }).click();
  await expect(edit).toBeHidden();
  await page.getByRole('button', { name: '수정 바꾼 음원' }).click();
  await edit.getByRole('button', { name: '듣기 바꾼 음원' }).click();
  await expect(edit.getByRole('button', { name: '멈춤 바꾼 음원' })).toBeVisible();
  await edit.getByRole('button', { name: '음원 빼기' }).click();
  await edit.getByRole('button', { name: '저장' }).click();
  await expect(edit).toBeHidden();
  await expect(page.getByText('이 기기에 음원 있음')).toHaveCount(0);

  expect(sent).toEqual([]);
  expect(refused).toEqual([]);
});
