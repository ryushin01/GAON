import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/**
 * 내 FLAC의 가사: .lrc를 함께 골라 강조하기와, 시각이 없는 가사를 손으로 맞추기입니다.
 * 픽스처 e2e/fixtures/local-tagged.flac은 무음 6초입니다. 가사는 모두 지어낸 글입니다.
 */
const FLAC = 'e2e/fixtures/local-tagged.flac';

async function register(page: Page, lyrics: string | Buffer) {
  const lrc = join(mkdtempSync(join(tmpdir(), 'gaon-lrc-')), 'local-tagged.lrc');
  writeFileSync(lrc, lyrics);
  await page.goto('/library');
  await page.getByRole('button', { name: '내 FLAC', exact: true }).click();
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: '기기에서 FLAC 가져오기' }).click();
  await (await chooser).setFiles([FLAC, lrc]);
  await page.getByRole('dialog', { name: '곡 정보 입력' }).getByRole('button', { name: '저장', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: '1곡을 가져왔습니다.' })).toBeAttached();
}

async function openLyrics(page: Page) {
  await page.getByRole('button', { name: /^새벽 산책 유신 .*재생$/ }).click();
  await page.getByRole('button', { name: /플레이어 열기/ }).click();
  await expect(page.getByRole('heading', { name: '새벽 산책', level: 1 })).toBeVisible();
  // 좁은 화면에서는 가사를 단추로 엽니다.
  const open = page.getByRole('button', { name: '가사 보기', exact: true }).last();
  if (await open.isVisible()) await open.click();
}

const current = (page: Page) => page.locator('[role="button"][aria-current="true"]');
const position = async (page: Page) => Number(await page.getByRole('slider', { name: '재생 위치' }).getAttribute('aria-valuenow'));

test('옛 인코딩(CP949)의 .lrc를 함께 고르면 부르는 줄이 강조되고, 줄을 누르면 그 자리로 갑니다', async ({ page }) => {
  // "[00:00.50]가나\n[00:02.00]다라\n[00:04.00]\n[00:05.00]마바"를 CP949로 적은 바이트입니다.
  const text = (ascii: string, ...hangul: number[]) => Buffer.concat([Buffer.from(ascii), Buffer.from(hangul)]);
  await register(page, Buffer.concat([
    text('[00:00.50]', 0xb0, 0xa1, 0xb3, 0xaa),
    text('\n[00:02.00]', 0xb4, 0xd9, 0xb6, 0xf3),
    text('\n[00:04.00]\n[00:05.00]', 0xb8, 0xb6, 0xb9, 0xd9),
  ]));
  await openLyrics(page);
  await expect(current(page).filter({ hasText: '가나' })).toBeVisible();
  await expect(current(page).filter({ hasText: '다라' })).toBeVisible();
  await page.getByRole('button', { name: '마바', exact: true }).click();
  await expect(current(page).filter({ hasText: '마바' })).toBeVisible();
  expect(await position(page)).toBeGreaterThanOrEqual(5);

  // Tab으로는 가사에 한 번만 서고, 방향키로 줄을 옮깁니다.
  const row = page.getByRole('button', { name: '다라', exact: true });
  await page.getByRole('button', { name: '마바', exact: true }).focus();
  await page.keyboard.press('ArrowUp');
  await expect(row).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(current(page).filter({ hasText: '다라' })).toBeVisible();
});

test('시각이 없는 가사를 스페이스 바와 단추로 맞추고, 되돌리고, 옮겨 저장하면 강조되고 새로 고쳐도 남습니다', async ({ page }) => {
  await register(page, '하늘 한 줄\n바다 한 줄\n들판 한 줄\n');
  await openLyrics(page);
  await page.getByRole('button', { name: '가사 맞추기' }).click();
  const dialog = page.getByRole('dialog', { name: '가사 맞추기' });
  const start = dialog.getByRole('button', { name: '지금 시작' });
  await expect(start).toBeFocused();
  await expect(dialog.getByRole('button', { name: '저장', exact: true })).toBeDisabled();
  await page.waitForTimeout(1000);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target} ${v.nodes[0]?.failureSummary}`)).toEqual([]);

  // 처음부터 들으며 맞춥니다. 무음 6초라 넉넉히 앞에서 누릅니다.
  await dialog.getByRole('button', { name: '처음부터 다시' }).click();
  const rows = dialog.getByRole('listitem');
  await page.waitForTimeout(500);
  // 마우스로 다른 단추를 누른 뒤에도 스페이스 바는 그 단추가 아니라 시각 적기입니다.
  await page.keyboard.press('Space');
  await expect(rows.nth(0)).not.toContainText('-:--');
  await expect(rows.nth(1)).toHaveAttribute('aria-current', 'true');
  await start.click();
  await expect(rows.nth(1)).not.toContainText('-:--');
  await dialog.getByRole('button', { name: '한 줄 되돌리기' }).click();
  await expect(rows.nth(1)).toContainText('-:--');
  await start.click();
  await start.click();
  await expect(dialog.getByRole('button', { name: '모두 맞췄습니다' })).toBeDisabled();

  // 0.1초 뒤로 옮깁니다.
  const label = async () => Number((await rows.nth(2).innerText()).match(/0:(\d\d\.\d)/)?.[1]);
  const before = await label();
  await dialog.getByRole('button', { name: '들판 한 줄 +0.1초' }).click();
  await expect.poll(label).toBeCloseTo(before + 0.1, 1);

  // 저장하지 않고 닫으려 하면 한 번 더 묻습니다.
  await page.keyboard.press('Escape');
  const confirm = page.getByRole('dialog', { name: '맞춘 가사를 버릴까요?' });
  await confirm.getByRole('button', { name: '취소' }).click();
  await dialog.getByRole('button', { name: '저장', exact: true }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('button', { name: '가사 시각 고치기' })).toBeVisible();
  await page.getByRole('button', { name: '하늘 한 줄', exact: true }).click();
  await expect(current(page).filter({ hasText: '한 줄' })).toHaveCount(1);

  await page.goto('/library');
  await page.getByRole('button', { name: '내 FLAC', exact: true }).click();
  await openLyrics(page);
  await expect(page.getByRole('button', { name: '가사 시각 고치기' })).toBeVisible();
});

test('키보드로 다른 단추에 옮겨 가면 스페이스 바는 그 단추를 누릅니다', async ({ page }) => {
  await register(page, '하늘 한 줄\n바다 한 줄\n');
  await openLyrics(page);
  await page.getByRole('button', { name: '가사 맞추기' }).click();
  const dialog = page.getByRole('dialog', { name: '가사 맞추기' });
  await expect(dialog.getByRole('button', { name: '지금 시작' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('button', { name: '취소' })).toBeFocused();
  await page.keyboard.press('Space');
  await expect(dialog).toBeHidden();
});
