import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { _electron, expect, test, type ElectronApplication, type Page } from '@playwright/test';

import { makeFlac } from './support/makeFlac';

/** 설치본 안의 실행 파일을 그대로 실행합니다. GAON_EXECUTABLE로 경로를 넘깁니다. */
const executablePath = process.env.GAON_EXECUTABLE;

// 환경 조건부 건너뜀: 설치본 실행 파일이 있어야 돌 수 있습니다. CI는 desktop.yml이 Windows·macOS 설치본을 만든 뒤 GAON_EXECUTABLE을 넘겨 돌립니다.
test.skip(!executablePath, 'GAON_EXECUTABLE이 없으면 건너뜁니다.');

/** 시험마다 쓰는 임시 폴더입니다. 음악 폴더도 이 안(music)으로 적어 두어, 실제 `음악/GAON` 폴더를 만들거나 읽지 않습니다. */
function tempDir() {
  const dir = mkdtempSync(join(tmpdir(), 'gaon-'));
  mkdirSync(join(dir, 'data'));
  mkdirSync(join(dir, 'music'));
  writeFileSync(join(dir, 'data', 'music-folder.json'), JSON.stringify({ dir: join(dir, 'music') }));
  return dir;
}

test('PC 앱에서 스트리밍과 로컬 FLAC이 재시작 뒤에도 동작합니다', async () => {
  test.setTimeout(180_000);
  const dir = tempDir();
  const args = [`--user-data-dir=${join(dir, 'data')}`];
  const fake = join(dir, 'fake.flac');
  writeFileSync(fake, 'not flac');
  const realFile = join(process.cwd(), 'public-media', 'audio', 'glass-city-1.flac');

  let app = await _electron.launch({ executablePath: executablePath!, args });
  let win = await app.firstWindow();
  const violations: string[] = [];
  win.on('console', (message) => {
    if (message.text().includes('Content Security Policy')) violations.push(message.text());
  });
  await expect(win.getByRole('heading', { name: '빛 (The Light)', level: 2 })).toBeVisible({ timeout: 30_000 });
  await win.getByRole('link', { name: 'TOP 100', exact: true }).click();
  await expect(win).toHaveTitle('TOP 100 - GAON');
  await win.getByRole('button', { name: '전체 재생' }).click();
  await expect(async () => {
    expect(await win.evaluate(() => navigator.mediaSession?.metadata?.title)).toBe('빛 (The Light)');
  }).toPass({ timeout: 15_000 });

  await win.getByRole('link', { name: '보관함', exact: true }).click();
  await win.getByRole('button', { name: '내 FLAC' }).click();
  const [chooser] = await Promise.all([win.waitForEvent('filechooser'), win.getByRole('button', { name: /기기에서 FLAC/ }).click()]);
  await chooser.setFiles([realFile, fake]);
  // 고른 FLAC의 메타데이터로 채운 곡 정보 창이 뜹니다. 읽은 정보 그대로 저장합니다.
  const info = win.getByRole('dialog', { name: '곡 정보 입력' });
  await expect(info.getByLabel('제목', { exact: true })).not.toHaveValue('');
  await info.getByRole('button', { name: '저장', exact: true }).click();
  const imported = win.getByRole('alert').filter({ hasText: '1곡을 가져왔습니다' });
  await expect(imported).toContainText('fake.flac');
  // 앱이 쓰는 스크립트·이미지·음원·글꼴은 콘텐츠 보안 정책 안에 있습니다.
  expect(violations).toEqual([]);
  // 정책에 없는 인라인 스크립트는 실행되지 않습니다(DevTools로 실행하는 evaluate 자체는 정책을 받지 않음).
  const injected = await win.evaluate(async () => {
    const script = document.createElement('script');
    script.textContent = 'window.__injected = true';
    document.head.append(script);
    await new Promise((resolve) => setTimeout(resolve, 100));
    return (window as { __injected?: boolean }).__injected ?? false;
  });
  expect(injected).toBe(false);
  // 다크 테마를 고른 채로 다시 켭니다. index.html의 테마 스크립트는 CSP 해시가 맞아야 실행됩니다.
  await win.getByRole('link', { name: '설정', exact: true }).click();
  await win.getByRole('button', { name: '다크', exact: true }).click();
  await app.close();

  app = await _electron.launch({ executablePath: executablePath!, args });
  win = await app.firstWindow();
  // 콘솔 감시는 첫 문서를 읽은 뒤에 붙어 위반을 놓칠 수 있어, 테마 스크립트가 실제로 실행됐는지 봅니다.
  // (Windows는 git이 화면 파일을 CRLF로 받아, 해시를 계산할 때 줄바꿈을 맞추지 않으면 여기서 막힙니다.)
  await expect.poll(() => win.evaluate(() => document.documentElement.dataset.theme ?? '')).toBe('dark');
  await expect(win.getByRole('heading', { name: '빛 (The Light)', level: 2 })).toBeVisible({ timeout: 30_000 });
  await win.getByRole('link', { name: '보관함', exact: true }).click();
  await win.getByRole('button', { name: '내 FLAC' }).click();
  await win.getByRole('button', { name: /네온 레인.*재생/ }).first().click();
  await win.getByRole('button', { name: /플레이어 열기/ }).click();
  const slider = win.getByRole('slider', { name: '재생 위치' });
  await expect(async () => {
    expect(Number(await slider.getAttribute('aria-valuenow'))).toBeGreaterThan(0);
  }).toPass({ timeout: 15_000 });
  await app.close();
});

test('네트워크 없이 켜도 데모 카탈로그로 모든 화면이 커버·CD 라벨·글꼴과 함께 뜹니다', async () => {
  test.setTimeout(180_000);
  const dir = tempDir();
  // 모든 호스트 이름을 찾지 못하게 하고 프록시도 닫힌 포트로 보내, 앱(gaon://) 밖으로 나가는 요청이 모두 실패하게 합니다.
  const args = [`--user-data-dir=${join(dir, 'data')}`, '--host-resolver-rules=MAP * ~NOTFOUND', '--proxy-server=http://127.0.0.1:9'];
  const app = await _electron.launch({ executablePath: executablePath!, args });
  const win = await app.firstWindow();
  const notice = win.getByRole('status').filter({ hasText: '오프라인 데모' });
  await expect(win.getByRole('heading', { name: '빛 (The Light)', level: 2 })).toBeVisible({ timeout: 30_000 });
  await expect(notice).toBeVisible();
  const images = (folder: string) =>
    win.evaluate((dir) => [...document.images].filter((img) => img.src.includes(`/offline-media/${dir}/`) && img.complete && img.naturalWidth > 0).length, folder);
  await expect.poll(() => images('disc'), { timeout: 15_000 }).toBeGreaterThan(0);
  expect(await win.evaluate(() => document.fonts.check('16px GaonSans', '가온'))).toBe(true);
  const screens: [string, RegExp][] = [
    ['TOP 100', /TOP 100 - GAON/],
    ['검색', /검색 - GAON/],
    ['보관함', /보관함 - GAON/],
    ['설정', /설정 - GAON/],
  ];
  for (const [link, title] of screens) {
    await win.getByRole('link', { name: link, exact: true }).click();
    await expect(win).toHaveTitle(title);
    await expect(notice).toBeVisible();
  }
  await win.getByRole('link', { name: 'TOP 100', exact: true }).click();
  await expect.poll(() => images('art'), { timeout: 15_000 }).toBeGreaterThan(0);
  // 앱에 든 데모 곡은 네트워크 없이 재생합니다.
  await win.getByRole('button', { name: /^빛 \(The Light\) 유신 .*재생$/ }).first().click();
  await expect(async () => {
    expect(await win.evaluate(() => navigator.mediaSession?.metadata?.title)).toBe('빛 (The Light)');
  }).toPass({ timeout: 15_000 });
  await app.close();
});

test('PC 앱도 앱에 든 글꼴(Lato·GaonSans) CSS와 파일을 받아 그립니다', async () => {
  test.setTimeout(120_000);
  const dir = tempDir();
  const app = await _electron.launch({ executablePath: executablePath!, args: [`--user-data-dir=${join(dir, 'data')}`] });
  const win = await app.firstWindow();
  const heading = win.getByRole('heading', { name: '빛 (The Light)', level: 2 });
  await expect(heading).toBeVisible({ timeout: 30_000 });
  // 앱 안의 없는 파일은 index.html로 돌아와 CSS로 읽히지 않으므로, 규칙(@font-face)이 든 스타일시트 3개가 붙었는지 봅니다.
  const sheets = () =>
    win.evaluate(() =>
      [...document.styleSheets]
        .filter((sheet) => sheet.href?.includes('/fonts/'))
        .map((sheet) => ({ path: new URL(sheet.href ?? '').pathname, faces: [...sheet.cssRules].filter((rule) => rule instanceof CSSFontFaceRule).length })),
    );
  await expect.poll(async () => (await sheets()).filter((sheet) => sheet.faces > 0).map((sheet) => sheet.path).sort(), { timeout: 15_000 }).toEqual(['/fonts/gaon-sans-rest.css', '/fonts/gaon-sans.css', '/fonts/lato.css']);
  const loaded = () =>
    win.evaluate(async () => {
      await document.fonts.ready;
      return [...new Set([...document.fonts].filter((face) => face.status === 'loaded').map((face) => face.family.replace(/["']/g, '')))].sort();
    });
  await expect.poll(loaded, { timeout: 15_000 }).toEqual(expect.arrayContaining(['GaonSans', 'Lato']));
  expect(await win.evaluate(() => document.fonts.check('16px Lato') && document.fonts.check('16px GaonSans', '가온'))).toBe(true);
  await app.close();
});

test('독점 출력을 켜면 재생기로 스트리밍과 로컬 FLAC을 재생합니다', async () => {
  test.setTimeout(180_000);
  const dir = tempDir();
  const args = [`--user-data-dir=${join(dir, 'data')}`];
  const env = { ...process.env, GAON_AUDIO_BACKEND: process.env.GAON_AUDIO_BACKEND ?? 'null' };
  const realFile = join(process.cwd(), 'public-media', 'audio', 'glass-city-1.flac');

  let app = await _electron.launch({ executablePath: executablePath!, args, env });
  let win = await app.firstWindow();
  await expect(win.getByRole('heading', { name: '빛 (The Light)', level: 2 })).toBeVisible({ timeout: 30_000 });
  await win.getByRole('link', { name: '설정', exact: true }).click();
  await win.getByRole('button', { name: '비트 퍼펙트 (독점)' }).click();
  await expect(win.getByRole('button', { name: '비트 퍼펙트 (독점)' })).toHaveAttribute('aria-pressed', 'true');

  await win.getByRole('link', { name: 'TOP 100', exact: true }).click();
  await win.getByRole('button', { name: /^빛 \(The Light\) 유신 .*재생$/ }).click();
  await win.getByRole('button', { name: /플레이어 열기/ }).click();
  const slider = win.getByRole('slider', { name: '재생 위치' });
  await expect(async () => {
    expect(Number(await slider.getAttribute('aria-valuenow'))).toBeGreaterThan(1);
  }).toPass({ timeout: 30_000 });
  // 실제 출력 상태를 표시합니다. 시험 출력에서는 비트 퍼펙트라고 말하지 않습니다.
  await expect(win.getByText(process.env.GAON_AUDIO_BACKEND === 'real' ? /^(비트 퍼펙트 ·|장치가 .*변환 중$|.*공유 모드로 재생 중$)/ : /^시험 출력$/)).toBeVisible();
  // 출력 배지를 누르면 신호 경로 창이 재생기를 거치는 길(해독 → 장치 형식)을 보여 줍니다.
  await win.getByRole('button', { name: /, 신호 경로 보기$/ }).click();
  const signal = win.getByRole('dialog', { name: '신호 경로' });
  await expect(signal.getByText('GAON 재생기 · 정수 샘플을 그대로 넘김')).toBeVisible();
  await signal.getByRole('button', { name: '닫기' }).click();
  await expect(signal).toBeHidden();
  // 재생기도 미디어 키와 운영체제 재생 표시를 쓰도록 Media Session에 곡과 상태를 알립니다.
  const session = () => win.evaluate(() => ({ title: navigator.mediaSession?.metadata?.title ?? '', state: navigator.mediaSession?.playbackState }));
  await expect(async () => {
    expect(await session()).toEqual({ title: '빛 (The Light)', state: 'playing' });
  }).toPass({ timeout: 10_000 });

  const before = Number(await slider.getAttribute('aria-valuenow'));
  await slider.focus();
  await win.keyboard.press('ArrowRight');
  await expect(async () => {
    expect(Number(await slider.getAttribute('aria-valuenow'))).toBeGreaterThanOrEqual(before + 4);
  }).toPass({ timeout: 10_000 });

  const title = win.getByRole('heading', { level: 1 });
  await win.getByRole('button', { name: '다음 곡' }).click();
  await expect(title).toHaveText('따뜻한 여름');
  await expect(async () => {
    expect(Number(await slider.getAttribute('aria-valuenow'))).toBeGreaterThan(0);
  }).toPass({ timeout: 30_000 });
  await win.getByRole('button', { name: '일시정지' }).click();
  await expect(win.getByRole('button', { name: '재생', exact: true })).toBeVisible();
  await expect(async () => {
    expect(await session()).toEqual({ title: '따뜻한 여름', state: 'paused' });
  }).toPass({ timeout: 10_000 });
  await win.getByRole('button', { name: '플레이어 닫기' }).click();

  await win.getByRole('link', { name: '보관함', exact: true }).click();
  await win.getByRole('button', { name: '내 FLAC' }).click();
  const [chooser] = await Promise.all([win.waitForEvent('filechooser'), win.getByRole('button', { name: /기기에서 FLAC/ }).click()]);
  await chooser.setFiles([realFile]);
  // 곡 정보 창에서 읽은 정보 그대로 저장합니다.
  await win.getByRole('dialog', { name: '곡 정보 입력' }).getByRole('button', { name: '저장', exact: true }).click();
  await expect(win.getByRole('status').filter({ hasText: '1곡을 가져왔습니다' })).toBeVisible();
  await win.getByRole('button', { name: /재생$/ }).last().click();
  await win.getByRole('button', { name: /플레이어 열기/ }).click();
  await expect(async () => {
    expect(Number(await win.getByRole('slider', { name: '재생 위치' }).getAttribute('aria-valuenow'))).toBeGreaterThan(0);
  }).toPass({ timeout: 30_000 });
  await app.close();

  // 설정이 다시 켜도 유지됩니다.
  app = await _electron.launch({ executablePath: executablePath!, args, env });
  win = await app.firstWindow();
  await expect(win.getByRole('heading', { name: '빛 (The Light)', level: 2 })).toBeVisible({ timeout: 30_000 });
  await win.getByRole('link', { name: '설정', exact: true }).click();
  await expect(win.getByRole('button', { name: '비트 퍼펙트 (독점)' })).toHaveAttribute('aria-pressed', 'true');
  await app.close();
});

test('비트 퍼펙트 재생기는 같은 형식의 다음 곡을 끊김 없이 이어 재생합니다', async () => {
  test.setTimeout(180_000);
  const dir = tempDir();
  const args = [`--user-data-dir=${join(dir, 'data')}`];
  const env = { ...process.env, GAON_AUDIO_BACKEND: process.env.GAON_AUDIO_BACKEND ?? 'null' };

  const app = await _electron.launch({ executablePath: executablePath!, args, env });
  const win = await app.firstWindow();
  await expect(win.getByRole('heading', { name: '빛 (The Light)', level: 2 })).toBeVisible({ timeout: 30_000 });
  await win.getByRole('link', { name: '설정', exact: true }).click();
  await win.getByRole('button', { name: '비트 퍼펙트 (독점)' }).click();
  // 재생기가 보내는 이벤트를 모읍니다. 이어 붙이면 ended 없이 advanced가 옵니다.
  await win.evaluate(() => {
    const w = window as unknown as { gaonAudio: { onEvent: (listener: (event: { event: string }) => void) => void }; gaonEvents: string[] };
    w.gaonEvents = [];
    w.gaonAudio.onEvent((event) => w.gaonEvents.push(event.event));
  });

  // 앨범 「빛 (The Light)」의 곡은 모두 96kHz/24bit라 장치를 다시 열지 않고 이어 붙일 수 있습니다.
  await win.getByRole('link', { name: '검색', exact: true }).click();
  await win.getByRole('searchbox').fill('빛');
  await win.getByRole('link', { name: /^빛 \(The Light\) 유신/ }).first().click();
  await win.getByRole('button', { name: '전체 재생' }).click();
  await win.getByRole('button', { name: /플레이어 열기/ }).click();
  const title = win.getByRole('heading', { level: 1 });
  await expect(title).toHaveText('빛 (The Light)');
  const slider = win.getByRole('slider', { name: '재생 위치' });
  const position = async () => Number(await slider.getAttribute('aria-valuenow'));
  await expect.poll(position, { timeout: 30_000 }).toBeGreaterThan(0);

  // 30초 곡의 끝 무렵으로 옮겨, 끝까지 들으면 다음 곡으로 넘어가게 합니다. 한 번에 5초씩 옮기므로 22초를 넘으면 멈춰,
  // 옮긴 위치를 확인하는 동안 곡이 끝나 버리지 않게 합니다(넘어가면 위치가 다음 곡 기준으로 돌아감).
  await slider.focus();
  while ((await position()) < 22) {
    const before = await position();
    await win.keyboard.press('ArrowRight');
    await expect.poll(position).toBeGreaterThanOrEqual(before + 4);
  }
  await expect(title).toHaveText('그림자가 머문 자리', { timeout: 20_000 });
  const events = await win.evaluate(() => (window as unknown as { gaonEvents: string[] }).gaonEvents);
  expect(events).toContain('advanced');
  expect(events).not.toContain('ended');
  // 넘어간 곡의 재생 위치는 그 곡의 처음부터 셉니다.
  await expect.poll(position).toBeLessThan(10);
  await expect.poll(position).toBeGreaterThan(0);
  await app.close();
});

test('인터넷이 없어도 PC 앱이 데모 카탈로그로 열리고 앱에 든 곡을 재생합니다', async () => {
  test.setTimeout(180_000);
  const dir = tempDir();
  // 닿지 않는 프록시로 화면의 모든 http(s) 요청을 끊고, 남은 요청도 Playwright가 막습니다.
  const args = [`--user-data-dir=${join(dir, 'data')}`, '--proxy-server=http://127.0.0.1:9', '--proxy-bypass-list=<-loopback>'];
  const env = { ...process.env, GAON_AUDIO_BACKEND: process.env.GAON_AUDIO_BACKEND ?? 'null' };

  const app = await _electron.launch({ executablePath: executablePath!, args, env });
  await app.context().route((url) => url.protocol === 'http:' || url.protocol === 'https:', (route) => route.abort('internetdisconnected'));
  const win = await app.firstWindow();
  await win.reload();
  await expect(win.getByRole('heading', { name: '빛 (The Light)', level: 2 })).toBeVisible({ timeout: 30_000 });
  await expect(win.getByRole('status').filter({ hasText: '오프라인 데모' })).toBeVisible();

  await win.getByRole('link', { name: 'TOP 100', exact: true }).click();
  await expect(win.getByText('100곡')).toBeVisible();
  await win.getByRole('button', { name: /^빛 \(The Light\) 유신 .*재생$/ }).click();
  await win.getByRole('button', { name: /플레이어 열기/ }).click();
  const slider = win.getByRole('slider', { name: '재생 위치' });
  const position = async () => Number(await slider.getAttribute('aria-valuenow'));
  await expect.poll(position, { timeout: 30_000 }).toBeGreaterThan(0);
  await win.getByRole('button', { name: '플레이어 닫기' }).click();

  // 비트 퍼펙트 재생기도 앱에 든 곡을 받아 재생합니다.
  await win.getByRole('link', { name: '설정', exact: true }).click();
  await win.getByRole('button', { name: '비트 퍼펙트 (독점)' }).click();
  await win.getByRole('link', { name: '검색', exact: true }).click();
  await win.getByRole('searchbox').fill('빛');
  await win.getByRole('link', { name: /^빛 \(The Light\) 유신/ }).first().click();
  await win.getByRole('button', { name: '전체 재생' }).click();
  await win.getByRole('button', { name: /플레이어 열기/ }).click();
  await expect(win.getByRole('heading', { level: 1 })).toHaveText('빛 (The Light)');
  await expect.poll(position, { timeout: 30_000 }).toBeGreaterThan(1);
  await win.getByRole('button', { name: '다음 곡' }).click();
  await expect(win.getByRole('heading', { level: 1 })).toHaveText('그림자가 머문 자리');
  await expect.poll(position, { timeout: 30_000 }).toBeGreaterThan(0);
  await app.close();
});

test('음악 폴더에 넣어 둔 FLAC은 앱을 열면 등록 없이 바로 재생되고, 넣고 빼면 목록이 따라옵니다', async () => {
  test.setTimeout(240_000);
  const dir = tempDir();
  const music = join(dir, 'music');
  const media = join(process.cwd(), 'public-media', 'audio');
  mkdirSync(join(music, '시티팝'));
  // 이름에 빈칸·따옴표가 든 파일도 재생기까지 이어지는지 봅니다(Windows는 따옴표를 쓸 수 없음).
  const first = join(music, '시티팝', "01 네온 'Rain'.flac");
  copyFileSync(join(media, 'glass-city-1.flac'), first);
  copyFileSync(join(media, 'glass-city-2.flac'), join(music, '시티팝', '02.flac'));
  writeFileSync(join(music, '메모.txt'), 'x');
  writeFileSync(join(music, 'broken.flac'), 'not flac');
  const original = { data: readFileSync(first), time: statSync(first).mtimeMs };
  const args = [`--user-data-dir=${join(dir, 'data')}`];
  const env = { ...process.env, GAON_AUDIO_BACKEND: process.env.GAON_AUDIO_BACKEND ?? 'null' };
  const position = async (win: Page) => Number(await win.getByRole('slider', { name: '재생 위치' }).getAttribute('aria-valuenow'));
  const openTab = async (win: Page) => {
    await win.getByRole('link', { name: '보관함', exact: true }).click();
    await win.getByRole('button', { name: '내 FLAC', exact: true }).click();
  };

  let app = await _electron.launch({ executablePath: executablePath!, args, env });
  let win = await app.firstWindow();
  const violations: string[] = [];
  win.on('console', (message) => {
    if (message.text().includes('Content Security Policy')) violations.push(message.text());
  });
  // 홈에 바로 나오고, 한 번 누르면 재생됩니다.
  await win.getByRole('button', { name: '내 음악 폴더 2곡 전체 재생' }).click({ timeout: 30_000 });
  await win.getByRole('button', { name: /플레이어 열기/ }).click();
  await expect(win.getByRole('heading', { level: 1 })).toHaveText('네온 레인');
  await expect.poll(() => position(win), { timeout: 30_000 }).toBeGreaterThan(1);
  // 재생 위치를 옮길 수 있습니다(파일의 일부만 받는 요청).
  await win.getByRole('slider', { name: '재생 위치' }).focus();
  for (let i = 0; i < 3; i += 1) await win.keyboard.press('ArrowRight');
  await expect.poll(() => position(win)).toBeGreaterThan(14);
  await win.getByRole('button', { name: '플레이어 닫기' }).click();

  await openTab(win);
  await expect(win.getByText(`폴더에서 2곡을 읽었습니다. 건너뛴 파일이 있습니다: FLAC이 아닌 파일 1개, 읽을 수 없는 파일 1개.`)).toBeVisible();
  const row = (title: string) => win.getByRole('button', { name: new RegExp(`^${title} .*재생$`) });
  await expect(row('네온 레인')).toBeVisible();

  // 앱이 켜진 채로 넣으면 나오고, 빼면 사라집니다.
  const cover = readFileSync(join(process.cwd(), 'assets', 'icon.png'));
  mkdirSync(join(music, '새 앨범'));
  writeFileSync(join(music, '새 앨범', '새벽.flac'), makeFlac({ sound: '새벽', tags: { TITLE: '새벽 산책', ARTIST: '유신' }, art: cover }));
  await expect(row('새벽 산책')).toBeVisible({ timeout: 15_000 });
  // 태그에 든 앞표지도 그려집니다.
  await expect.poll(() => win.evaluate(() => [...document.images].some((img) => img.src.includes('/__folder/art/') && img.complete && img.naturalWidth > 0)), { timeout: 15_000 }).toBe(true);
  rmSync(join(music, '새 앨범'), { recursive: true });
  await expect(row('새벽 산책')).toBeHidden({ timeout: 15_000 });

  // 앱에서 고친 제목은 파일 이름을 바꾸고 앱을 다시 켜도 이어지고, 원본은 그대로입니다.
  await win.getByRole('button', { name: /^네온 레인 더보기/ }).click();
  await win.getByRole('button', { name: '곡 정보 수정' }).click();
  const edit = win.getByRole('dialog', { name: '곡 정보 수정' });
  await edit.getByLabel('제목', { exact: true }).fill('폴더에서 고친 제목');
  await edit.getByRole('button', { name: '저장', exact: true }).click();
  await expect(row('폴더에서 고친 제목')).toBeVisible();
  const moved = join(music, '옮긴 곡.flac');
  renameSync(first, moved);
  expect(violations).toEqual([]);
  await app.close();

  app = await _electron.launch({ executablePath: executablePath!, args, env });
  win = await app.firstWindow();
  // 비트 퍼펙트 재생기도 원본을 바로 읽습니다(캐시로 복사하지 않음).
  await win.getByRole('link', { name: '설정', exact: true }).click({ timeout: 30_000 });
  await expect(win.getByRole('heading', { name: '음악 폴더' })).toBeVisible();
  await win.getByRole('button', { name: '비트 퍼펙트 (독점)' }).click();
  await openTab(win);
  await win.getByRole('button', { name: /^폴더에서 고친 제목 .*재생$/ }).click();
  await win.getByRole('button', { name: /플레이어 열기/ }).click();
  await expect(win.getByRole('heading', { level: 1 })).toHaveText('폴더에서 고친 제목');
  await expect.poll(() => position(win), { timeout: 30_000 }).toBeGreaterThan(1);
  // 독점 출력에서도 앱의 음량을 낮출 수 있고, 듣던 곡은 끊기지 않습니다.
  const volume = win.getByRole('slider', { name: '음량 조절' }).last();
  await volume.focus();
  await win.keyboard.press('ArrowLeft');
  await expect(volume).toHaveAttribute('aria-valuetext', '95%');
  const before = await position(win);
  await expect.poll(() => position(win)).toBeGreaterThan(before + 1);
  expect(existsSync(join(dir, 'data', 'audio-cache'))).toBe(false);
  expect(readFileSync(moved).equals(original.data)).toBe(true);
  expect(statSync(moved).mtimeMs).toBe(original.time);
  await app.close();
});

test('음악 폴더의 곡을 듣다 앱을 껐다 켜도 CD에 앨범 그림이 그려집니다', async () => {
  test.setTimeout(120_000);
  const dir = tempDir();
  // 소리가 진짜인 FLAC의 음질 블록(42바이트) 바로 뒤에 앞표지 블록을 끼웁니다.
  const sound = readFileSync(join(process.cwd(), 'public-media', 'audio', 'glass-city-1.flac'));
  const withArt = makeFlac({ sound: '그림', art: readFileSync(join(process.cwd(), 'assets', 'icon.png')) });
  const artEnd = 42 + 4 + withArt.readUIntBE(43, 3);
  writeFileSync(join(dir, 'music', '1.flac'), Buffer.concat([sound.subarray(0, 42), withArt.subarray(42, artEnd), sound.subarray(42)]));
  const args = [`--user-data-dir=${join(dir, 'data')}`];
  const env = { ...process.env, GAON_AUDIO_BACKEND: process.env.GAON_AUDIO_BACKEND ?? 'null' };
  const discArt = (win: Page) => win.evaluate(() => [...document.querySelectorAll<HTMLImageElement>('[data-testid="disc"] img')].some((img) => img.src.includes('/__folder/art/') && img.complete && img.naturalWidth > 0));

  let app = await _electron.launch({ executablePath: executablePath!, args, env });
  let win = await app.firstWindow();
  await win.getByRole('button', { name: '내 음악 폴더 1곡 전체 재생' }).click({ timeout: 30_000 });
  await win.getByRole('button', { name: /플레이어 열기/ }).click();
  await expect.poll(() => discArt(win), { timeout: 15_000 }).toBe(true);
  await app.close();

  app = await _electron.launch({ executablePath: executablePath!, args, env });
  win = await app.firstWindow();
  await win.getByRole('button', { name: /플레이어 열기/ }).click({ timeout: 30_000 });
  await expect.poll(() => discArt(win), { timeout: 15_000 }).toBe(true);
  await app.close();
});

test('밖에서 온 gaon://player 주소로 지난 재생 목록을 듣고, 로그인하지 않았거나 다른 주소면 재생하지 않습니다', async () => {
  test.setTimeout(240_000);
  const dir = tempDir();
  copyFileSync(join(process.cwd(), 'public-media', 'audio', 'glass-city-1.flac'), join(dir, 'music', '1.flac'));
  copyFileSync(join(process.cwd(), 'public-media', 'audio', 'glass-city-2.flac'), join(dir, 'music', '2.flac'));
  const args = [`--user-data-dir=${join(dir, 'data')}`];
  const env = { ...process.env, GAON_AUDIO_BACKEND: process.env.GAON_AUDIO_BACKEND ?? 'null' };
  // 운영체제가 앱에 주소를 넘길 때와 같은 이벤트입니다(macOS).
  const open = (app: ElectronApplication, url: string) => app.evaluate(({ app: main }, link) => void main.emit('open-url', { preventDefault: () => undefined }, link), url);
  const state = (win: Page) => win.evaluate(() => ({ title: navigator.mediaSession?.metadata?.title ?? '', state: navigator.mediaSession?.playbackState ?? 'none' }));

  let app = await _electron.launch({ executablePath: executablePath!, args, env });
  let win = await app.firstWindow();
  await expect(win.getByRole('button', { name: '내 음악 폴더 2곡 전체 재생' })).toBeVisible({ timeout: 30_000 });
  // 로그인하지 않았으면 재생하지 않고 까닭을 알립니다.
  await open(app, 'gaon://player/play');
  await expect(win.getByRole('status').filter({ hasText: '로그인하지 않아 재생하지 않았습니다' })).toBeVisible();
  await win.getByRole('link', { name: '설정', exact: true }).click();
  await win.getByRole('button', { name: /카카오/ }).click();
  await expect(win.getByText('데모 사용자').first()).toBeVisible();
  await expect(win.getByText('로그인하지 않아 재생하지 않았습니다')).toHaveCount(0);
  // 들을 곡이 없으면 앱만 열린 채 알립니다.
  await open(app, 'gaon://player/play');
  await expect(win.getByRole('status').filter({ hasText: '재생할 곡이 없습니다' })).toBeVisible();
  // 비트 퍼펙트 재생기로 바꿔, 아래에서 폴더를 읽기 전에 온 요청도 그 재생기까지 이어지는지 함께 봅니다.
  await win.getByRole('button', { name: '비트 퍼펙트 (독점)' }).click();
  await win.getByRole('link', { name: '홈', exact: true }).click();
  await win.getByRole('button', { name: '내 음악 폴더 2곡 전체 재생' }).click();
  await expect.poll(() => state(win), { timeout: 30_000 }).toEqual({ title: '네온 레인', state: 'playing' });
  await open(app, 'gaon://player/pause');
  await expect.poll(() => state(win)).toEqual({ title: '네온 레인', state: 'paused' });
  await app.close();

  // 앱을 켜게 한 요청은 화면이 준비된 뒤 한 번만 처리합니다.
  app = await _electron.launch({ executablePath: executablePath!, args, env });
  await open(app, 'gaon://player/play');
  win = await app.firstWindow();
  await expect.poll(() => state(win), { timeout: 30_000 }).toEqual({ title: '네온 레인', state: 'playing' });
  await win.waitForTimeout(1500);
  expect(await state(win)).toEqual({ title: '네온 레인', state: 'playing' });
  await open(app, 'gaon://player/play');
  await open(app, 'gaon://player/pause?x=1');
  await open(app, 'gaon://player/stop');
  await win.waitForTimeout(1000);
  expect(await state(win)).toEqual({ title: '네온 레인', state: 'playing' });
  await open(app, 'gaon://player/next');
  await expect.poll(async () => (await state(win)).title).not.toBe('네온 레인');
  await open(app, 'gaon://player/pause');
  await expect.poll(async () => (await state(win)).state).toBe('paused');
  await app.close();
});

test('음악 폴더의 .lrc로 부르는 줄을 강조하고, 켜 둔 채 바뀌면 따라가며, 고친 시각을 .lrc로 저장합니다', async () => {
  test.setTimeout(180_000);
  const dir = tempDir();
  const music = join(dir, 'music');
  const song = join(music, '노래.flac');
  const lrc = join(music, '노래.lrc');
  copyFileSync(join(process.cwd(), 'public-media', 'audio', 'glass-city-1.flac'), song);
  // 지어낸 가사입니다.
  writeFileSync(lrc, '[00:00.00]처음 줄\n[00:20.00]나중 줄\n');
  const original = readFileSync(song);
  const app = await _electron.launch({ executablePath: executablePath!, args: [`--user-data-dir=${join(dir, 'data')}`] });
  const win = await app.firstWindow();
  await win.getByRole('button', { name: '내 음악 폴더 1곡 전체 재생' }).click({ timeout: 30_000 });
  await win.getByRole('button', { name: /플레이어 열기/ }).click();
  const line = (name: string) => win.getByRole('button', { name, exact: true });
  await expect(line('처음 줄')).toHaveAttribute('aria-current', 'true');

  // 다른 프로그램이 가사를 바꾸면 듣던 곡의 화면도 바뀝니다.
  writeFileSync(lrc, '[00:00.00]바뀐 처음 줄\n[00:20.00]바뀐 나중 줄\n');
  await expect(line('바뀐 처음 줄')).toHaveAttribute('aria-current', 'true', { timeout: 20_000 });

  await win.getByRole('button', { name: '가사 시각 고치기' }).click();
  const dialog = win.getByRole('dialog', { name: '가사 맞추기' });
  await dialog.getByRole('button', { name: '바뀐 나중 줄 -0.1초' }).click();
  await dialog.getByRole('button', { name: '저장', exact: true }).click();
  await expect(dialog).toBeHidden();
  expect(readFileSync(lrc, 'utf8')).toBe('[00:00.00]바뀐 처음 줄\n[00:19.90]바뀐 나중 줄\n');
  expect(readFileSync(`${lrc}.bak`, 'utf8')).toBe('[00:00.00]바뀐 처음 줄\n[00:20.00]바뀐 나중 줄\n');
  expect(readFileSync(song).equals(original)).toBe(true);
  await app.close();
});
