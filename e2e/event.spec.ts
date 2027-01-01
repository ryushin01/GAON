// 청음 행사: 목록 화면, 견줘 듣기 창, 한 문서 안에서 도는 공간입니다. 소리는 데모 카탈로그의 지어낸 곡만 씁니다.

import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function openEvent(page: Page) {
  await page.goto('/event');
  await expect(page.getByRole('heading', { name: '들어 볼 아홉 곡' })).toBeVisible();
}
const compareButton = (page: Page) => page.getByRole('button', { name: /^견줘 듣기, 빛/ });
const enterButton = (page: Page) => page.getByRole('button', { name: /공간으로 들어가기/ });

test('홈에서 청음 행사로 가면 아홉 곡이 있고 axe 위반이 없습니다', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /청음 행사 보기/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: '청음 행사' })).toBeVisible();
  await expect(page.getByRole('button', { name: /^견줘 듣기,/ })).toHaveCount(9);
  await expect(page).toHaveTitle('청음 행사 - GAON');
  // 화면이 나타나는 동안(반투명)에는 대비가 낮게 재어지므로 끝난 뒤 잽니다.
  await page.waitForTimeout(1000);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('견줘 듣기 창에서 두 소리를 오가고, 맞혀 보고, Escape로 닫으면 단추로 돌아옵니다', async ({ page }) => {
  await openEvent(page);
  await compareButton(page).click();
  const dialog = page.getByRole('dialog');
  const everyday = dialog.getByRole('button', { name: /일반 음질/ });
  await expect(everyday).toBeEnabled({ timeout: 20_000 });
  // 받으면 바로 원음부터 들려줍니다.
  await expect(dialog.getByRole('button', { name: /^원음/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(dialog.getByRole('button', { name: '멈춤' })).toBeVisible();
  await everyday.click();
  await expect(everyday).toHaveAttribute('aria-pressed', 'true');
  // 고른 단추의 색이 바뀌는 동안에는 대비가 낮게 재어집니다.
  await page.waitForTimeout(600);
  expect((await new AxeBuilder({ page }).include('dialog').analyze()).violations).toEqual([]);

  await dialog.getByRole('button', { name: '맞혀 보기' }).click();
  // 맞히는 동안에는 어느 쪽이 원음인지 이름으로 드러나지 않습니다.
  await expect(dialog.getByRole('button', { name: /^원음/ })).toHaveCount(0);
  await dialog.getByRole('button', { name: '1번', exact: true }).click();
  await expect(dialog.getByText(/1번 가운데 [01]번/)).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(compareButton(page)).toBeFocused();
});

// 길게 이어지는 소리는 조금 밀려도 비슷해 보여, 세 곡이 60ms까지 어긋난 채 나란히 흘렀습니다.
test('두 소리가 얼마나 밀렸는지 표본 하나까지 찾습니다', async ({ page }) => {
  await openEvent(page);
  await page.addScriptTag({ url: '/event/compare.js' });
  const found = await page.evaluate(async () => {
    const lag = (window as Window & { GaonEvent?: { lag: (a: AudioBuffer, b: AudioBuffer) => number } }).GaonEvent?.lag;
    const ctx = new AudioContext();
    const get = async (url: string) => ctx.decodeAudioData(await (await fetch(url)).arrayBuffer());
    const out: (number | undefined)[] = [];
    for (const id of ['tide-pool-3', 'north-line-1', 'tide-pool-2']) {
      const original = await get(`http://localhost:8787/audio/${id}.flac`);
      const everyday = await get(`/event/listen/${id}.m4a`);
      // AAC를 풀 때 앞에 빈 소리를 남기는 브라우저처럼 1,105표본을 민 것도 봅니다.
      const late = ctx.createBuffer(1, everyday.length + 1105, everyday.sampleRate);
      late.getChannelData(0).set(everyday.getChannelData(0), 1105);
      out.push(lag?.(original, everyday), lag?.(original, late));
    }
    return out;
  });
  expect(found).toEqual([0, 1105, 0, 1105, 0, 1105]);
});

test('듣던 곡은 견줘 듣는 동안 멈추고, 닫으면 이어집니다', async ({ page }) => {
  await openEvent(page);
  await page.getByRole('button', { name: /^빛.*재생$/ }).click();
  const pause = page.getByRole('button', { name: '일시정지', exact: true }).first();
  await expect(pause).toBeVisible();
  await compareButton(page).click();
  await expect(page.getByRole('dialog').getByRole('button', { name: '멈춤' })).toBeVisible({ timeout: 20_000 });
  await expect(page.getByRole('button', { name: '일시정지', exact: true, includeHidden: true })).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(pause).toBeVisible();
});

test('공간은 iframe 없이 이 문서 안에서 돌고, 뒤로 가면 모두 거둡니다', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await openEvent(page);
  await enterButton(page).click();
  const space = page.getByRole('dialog', { name: 'GAON 청음 행사' });
  await expect(space).toBeVisible();
  await expect(space.getByRole('button', { name: 'EN' }).first()).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('iframe')).toHaveCount(0);
  // 뒤의 화면은 초점과 화면 낭독기에서 빠집니다.
  await expect(page.locator('#root')).toHaveAttribute('inert', '');
  await page.goBack();
  await expect(space).toHaveCount(0);
  await expect(page.locator('#root')).not.toHaveAttribute('inert', '');
  await expect(page.locator('head [data-gaon-event]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

// 그래픽 가속이 없는 검사 환경에서는 준비가 오래 걸려, 넓은 화면 하나에서 작은 창과 움직임 줄이기(가벼운 판)로만 봅니다.
test('「들어가기」를 누르면 첫 막으로 넘어가고, 소리 단추와 나가기가 있습니다', async ({ page }, info) => {
  test.skip(info.project.name !== 'wide', '오래 걸려 한 폭에서만 봅니다.');
  test.setTimeout(300_000);
  await page.setViewportSize({ width: 400, height: 300 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openEvent(page);
  await enterButton(page).click();
  const space = page.getByRole('dialog', { name: 'GAON 청음 행사' });
  await space.getByRole('button', { name: '[ 여기를 눌러 들어가기 ]' }).filter({ visible: true }).click({ timeout: 200_000 });
  await expect(space.getByText('어서 오세요')).toBeVisible({ timeout: 60_000 });
  await space.getByRole('button', { name: '나가기' }).filter({ visible: true }).click({ timeout: 20_000 });
  await expect(space).toHaveCount(0);
  await expect(enterButton(page)).toBeFocused();
});

test('공간의 파일을 받지 못하면 까닭을 알리고 다시 들어갈 수 있습니다', async ({ page }) => {
  await page.route('**/event/frame.js', (route) => route.abort());
  await openEvent(page);
  await enterButton(page).click();
  await expect(page.getByRole('alert').filter({ hasText: '공간을 열지 못했습니다' })).toBeVisible();
  await page.unroute('**/event/frame.js');
  await enterButton(page).click();
  await expect(page.getByRole('dialog', { name: 'GAON 청음 행사' })).toBeVisible();
});

/** 공간의 틀만 받아, 적어 준 장면들로 공간을 엽니다. 장면 코드가 report로 넘긴 값을 돌려줍니다. */
async function runFrame(page: Page, scenes: Record<string, { html?: string; uses?: string[]; code: string }>) {
  await page.route('**/event-frame', (route) => route.fulfill({ contentType: 'text/html; charset=utf-8', body: '<!doctype html><title>틀</title>' }));
  await page.goto('/event-frame');
  await page.addScriptTag({ url: '/event/frame.js' });
  return page.evaluate(
    (given) =>
      new Promise<unknown>((resolve) => {
        type Space = { page: (path: string, scene: { css: string; html: string; uses: string[]; run: unknown }) => void; start: (host: HTMLElement, options: object) => void };
        const space = (window as Window & { GaonEvent?: Space }).GaonEvent;
        for (const [path, { html = '', uses = [], code }] of Object.entries(given)) {
          const body = new Function('window', 'document', 'report', code);
          space?.page(path, { css: '', html, uses, run: (win: unknown, doc: unknown) => body(win, doc, resolve) });
        }
        space?.start(document.body, { base: '/event/', lang: 'ko' });
      }),
    scenes,
  );
}

// 장면 코드는 안쪽 장면을 주소로 찾아 준비가 끝났는지 묻습니다. 못 찾으면 시간 초과 20초를 다 기다려 「들어가기」가 늦게 나타났습니다(23초, 원본 10초).
test('공간의 틀은 안쪽 장면을 원본처럼 iframe 선택자와 주소로 찾습니다', async ({ page }) => {
  const found = await runFrame(page, {
    sea: { code: '' },
    shell: {
      html: '<v-frame src="sea.html?deep=1"></v-frame>',
      code: `const made = document.createElement('iframe'); made.src = 'sea.html';
        report([document.querySelector('iframe[src*="sea.html"]')?.getAttribute('src') ?? null, made.getAttribute('src')]);`,
    },
  });
  expect(found).toEqual(['sea.html?deep=1', 'sea.html']);
});

// 바다 장면은 바깥에서 온 말인지 e.source로 가려 듣습니다. 보낸 이가 틀리면 하얀 덮개가 걷히지 않았습니다.
test('장면끼리 주고받는 말에는 원본처럼 보낸 창이 적힙니다', async ({ page }) => {
  const heard = await runFrame(page, {
    sea: {
      // 안쪽 장면이 top을 자꾸 읽어도 바깥이 보낸 말의 보낸 이는 바깥입니다.
      code: `setInterval(() => window.top, 1);
        window.addEventListener('message', (e) => window.parent.postMessage({ fromParent: e.source === window.parent }, '*'));`,
    },
    shell: {
      html: '<v-frame src="sea.html"></v-frame>',
      code: `const inner = document.querySelector('iframe');
        window.addEventListener('message', (e) => report({ ...e.data, fromInner: e.source === inner.contentWindow, back: e.source.parent === window && e.source.top === window && e.source.window === e.source }));
        setTimeout(() => inner.contentWindow.postMessage('안녕', '*'), 300);`,
    },
  });
  // 껍데기는 보낸 이에서 parent를 거슬러 올라가 자기 창에 닿는지도 봅니다.
  expect(heard).toEqual({ fromParent: true, fromInner: true, back: true });
});

// 소리 엔진은 들어간 뒤에 <script>로 받습니다. 받기만 하고 돌리지 않으면 공간에 소리가 없습니다.
test('장면이 나중에 단 스크립트는 그 장면의 창에서 돌고, 돈 뒤에 다 받았다고 알립니다', async ({ page }) => {
  await page.route('**/event/late.js*', (route) => route.fulfill({ contentType: 'text/javascript; charset=utf-8', body: 'GaonEvent.page("late", { run(window) { window.LATE = "돌았음"; } });' }));
  const got = await runFrame(page, {
    shell: {
      code: `const s = document.createElement('script'); s.src = window.__u('late.js?v=') + 3;
        s.onload = () => report([window.LATE ?? null, 'LATE' in globalThis]);
        document.head.appendChild(s);`,
    },
  });
  expect(got).toEqual(['돌았음', false]);
});

// 소리 쪽은 window.frames로 안쪽 장면을 모두 훑어 누름을 듣습니다. 비어 있으면 「들어가기」를 눌러도 소리가 켜지지 않습니다.
test('window.frames로 안쪽 장면의 창을 차례로 찾고, 그 창에서 난 누름을 듣습니다', async ({ page }) => {
  const got = await runFrame(page, {
    sea: { html: '<button>소리</button>', code: '' },
    shell: {
      html: '<v-frame src="sea.html"></v-frame>',
      code: `setTimeout(() => {
          const inner = window.frames[0]; const count = window.frames.length;
          inner?.addEventListener('click', (e) => report([count, inner === document.querySelector('iframe').contentWindow, e.target.textContent]), { capture: true });
          if (!inner) report([count]); else inner.document.querySelector('button').click();
        }, 300);`,
    },
  });
  expect(got).toEqual([1, true, '소리']);
});

const SHELL = `<div id="stage"></div><div id="bl-ui"><div class="bl-tr"><button class="bl-ask">물어보기</button></div></div>
  <div id="ask" style="position:fixed;inset:0;display:flex;align-items:flex-end"><input aria-label="물음"><button class="x">−∞ dBFS</button></div>`;

test('물어보기가 열리면 뒤를 잠그고, 닫으면 연 단추로 초점이 돌아옵니다', async ({ page }) => {
  const got = await runFrame(page, {
    shell: {
      html: SHELL,
      uses: ['access'],
      code: `const html = document.documentElement; const at = (s) => document.querySelector(s); const rest = () => new Promise((go) => setTimeout(go, 50));
        (async () => {
          html.classList.add('m-ask'); await rest();
          const shut = [at('#stage').inert, at('#bl-ui').inert, at('#ask .x').getAttribute('aria-label')];
          html.classList.remove('m-ask'); await rest();
          report([...shut, at('#bl-ui').inert, document.activeElement === at('.bl-ask')]);
        })();`,
    },
  });
  expect(got).toEqual([true, true, '−∞ dBFS · 닫기', false, true]);
});

// 휴대폰 키보드는 화면을 밀지 않고 덮습니다(visualViewport만 줄어듦). 시험에서는 확대해서 같은 일을 만듭니다.
test('보이는 높이가 줄면 물어보기의 입력칸이 그 안으로 올라옵니다', async ({ page }) => {
  await runFrame(page, { shell: { html: SHELL, uses: ['access'], code: `setTimeout(() => report(1), 50);` } });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 });
  const input = page.getByRole('textbox', { name: '물음' });
  await expect.poll(() => input.evaluate((el) => el.getBoundingClientRect().bottom <= (window.visualViewport?.offsetTop ?? 0) + (window.visualViewport?.height ?? 0) + 1)).toBe(true);
  expect(await page.evaluate(() => (window.visualViewport?.height ?? 0) < window.innerHeight * 0.6)).toBe(true);
});
