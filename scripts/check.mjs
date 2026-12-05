#!/usr/bin/env node
// CI(.github/workflows/ci.yml의 check 작업)와 같은 검사를 같은 순서로 돌립니다: pnpm check
// 빌드 결과(dist, dist-pages, dist-admin, storybook-static)는 한 번 만들어 여러 검사가 함께 씁니다.
//
//   pnpm check                          # 전부
//   CHECK_SKIP=lighthouse,visual pnpm check   # 이름으로 건너뛰기(쉼표로 여럿)
//   CHECK_FROM=e2e pnpm check           # 그 단계부터(앞 단계의 빌드 결과가 있을 때)
//   CHECK_ONLY=media pnpm check         # 그 단계만(쉼표로 여럿)
//
// 필요한 것: Node 22, pnpm, Python 3(numpy·soundfile·pillow, 다른 python은 PYTHON=…), Playwright Chromium.
// 미디어(public-media)는 생성 스크립트가 바뀌지 않았으면 다시 만들지 않습니다(CI 캐시와 같은 기준).
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';

const PYTHON = process.env.PYTHON ?? 'python3';
const MEDIA_SCRIPTS = ['scripts/generate-media.py', 'scripts/disc_labels.py', 'scripts/cover_art.py', 'scripts/catalog_more.py'];
const MEDIA_STAMP = 'public-media/.generated-from';
const LOCAL_MEDIA = { EXPO_PUBLIC_MEDIA_BASE_URL: 'http://localhost:8787' };
const FLAC = (names) => names.map((name) => `public-media/audio/${name}.flac`);

function mediaHash() {
  const hash = createHash('sha256');
  for (const file of MEDIA_SCRIPTS) hash.update(readFileSync(file));
  return hash.digest('hex');
}

/** Lighthouse가 쓸 Chrome입니다. 따로 정하지 않았으면 Playwright가 받은 Chromium을 씁니다. */
async function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const { chromium } = await import('@playwright/test');
  return chromium.executablePath();
}

/** [이름, 실행할 명령(배열) 또는 함수, 덧붙일 환경 변수] */
const STEPS = [
  ['lint', ['pnpm', 'lint']],
  ['lint:fsd', ['pnpm', 'lint:fsd']],
  ['lint:css', ['pnpm', 'lint:css']],
  ['typecheck', ['pnpm', 'typecheck']],
  ['coverage', ['pnpm', 'test:coverage']],
  ['storybook', ['pnpm', 'build:storybook']],
  [
    'media',
    () => {
      const hash = mediaHash();
      if (existsSync(MEDIA_STAMP) && readFileSync(MEDIA_STAMP, 'utf8') === hash) {
        console.log('미디어 생성 스크립트가 그대로라 public-media를 다시 만들지 않습니다.');
        return 0;
      }
      const code = run([PYTHON, 'scripts/generate-media.py', 'public-media']);
      if (code === 0) writeFileSync(MEDIA_STAMP, hash);
      return code;
    },
  ],
  ['native', ['pnpm', 'build:native']],
  // 같은 앨범(같은 형식)의 두 곡은 이어 붙이기(갭리스)를, 형식이 다른 곡은 이어 붙이지 않는지를 함께 봅니다.
  ['native:test', ['pnpm', 'test:native', ...FLAC(['glass-city-1', 'glass-city-2', 'album-28-1'])]],
  ['native:smoke', ['pnpm', 'test:native:smoke', ...FLAC(['glass-city-1', 'glass-city-2'])], { SMOKE_SKIP_REAL: '1' }],
  ['build:web', ['pnpm', 'build:web'], LOCAL_MEDIA],
  ['e2e', ['pnpm', 'test:e2e']],
  ['offline', ['pnpm', 'test:offline']],
  ['lighthouse', async () => run(['pnpm', 'lighthouse'], { CHROME_PATH: await chromePath() })],
  ['build:pages', ['pnpm', 'build:web:pages'], LOCAL_MEDIA],
  ['pages', ['pnpm', 'test:pages']],
  ['build:admin', ['pnpm', 'build:admin:demo']],
  ['size', ['pnpm', 'size']],
  ['admin', ['pnpm', 'test:admin']],
  ['visual', ['pnpm', 'test:visual']],
];

function run(command, env = {}) {
  console.log(`\n$ ${Object.entries(env).map(([k, v]) => `${k}=${v} `).join('')}${command.join(' ')}`);
  const result = spawnSync(command[0], command.slice(1), { stdio: 'inherit', env: { ...process.env, ...env }, shell: process.platform === 'win32' });
  return result.status ?? 1;
}

const skip = new Set((process.env.CHECK_SKIP ?? '').split(',').map((s) => s.trim()).filter(Boolean));
const from = process.env.CHECK_FROM;
const only = new Set((process.env.CHECK_ONLY ?? '').split(',').map((s) => s.trim()).filter(Boolean));
const unknown = [...skip, ...only, ...(from ? [from] : [])].filter((name) => !STEPS.some(([step]) => step === name));
if (unknown.length) {
  console.error(`모르는 단계: ${unknown.join(', ')}. 단계: ${STEPS.map(([name]) => name).join(', ')}`);
  process.exit(2);
}

const timings = [];
let started = !from;
let failed = null;
for (const [name, command, env] of STEPS) {
  if (!started && name === from) started = true;
  if (!started || skip.has(name) || (only.size > 0 && !only.has(name))) continue;
  const begin = Date.now();
  console.log(`\n::group::${name}`);
  const code = typeof command === 'function' ? await command() : run(command, env);
  console.log('::endgroup::');
  timings.push([name, (Date.now() - begin) / 1000, code === 0]);
  if (code !== 0) {
    failed = name;
    break;
  }
}

const table = [
  '### 검사 단계별 시간 (pnpm check)',
  '',
  '| 단계 | 시간 | 결과 |',
  '|---|---:|---|',
  ...timings.map(([name, seconds, ok]) => `| ${name} | ${Math.round(seconds)}초 | ${ok ? '통과' : '실패'} |`),
  `| **합계** | ${Math.round(timings.reduce((sum, [, s]) => sum + s, 0))}초 | |`,
  '',
].join('\n');
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, table);
console.log(`\n${table}`);
if (failed) {
  console.error(`실패한 단계: ${failed}`);
  process.exit(1);
}
