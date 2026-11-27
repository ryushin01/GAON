/**
 * @jest-environment node
 */
// 배포 워크플로가 부르는 명령(check·apply)을 그대로 실행해 봅니다. 파일·fetch를 쓰므로 node 환경에서 돕니다.
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { main } from '../../../../scripts/catalog-publication.mjs';
import { draftFromCatalog, seedPublicCatalog } from '../api/seed';

import { buildPublicCatalog } from './buildCatalog';

const seed = seedPublicCatalog();
const built = buildPublicCatalog(draftFromCatalog(seed), seed.tracks.filter((t) => t.rank != null).map((t) => t.id));

const realFetch = global.fetch;
const env = { ...process.env };
let logs: string[] = [];

beforeEach(() => {
  logs = [];
  jest.spyOn(console, 'log').mockImplementation((message: string) => logs.push(message));
  jest.spyOn(console, 'warn').mockImplementation((message: string) => logs.push(message));
});
afterEach(() => {
  global.fetch = realFetch;
  process.env = { ...env };
  jest.restoreAllMocks();
});

function withSupabase() {
  process.env.SUPABASE_URL = 'https://example.supabase.co/';
  process.env.SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_test';
}

/** 공개 미디어 폴더를 흉내 냅니다. 게시본의 모든 그림·음원 파일을 빈 파일로 둡니다(missing은 빼고). */
function mediaDir(missing?: string) {
  const dir = mkdtempSync(join(tmpdir(), 'gaon-media-'));
  for (const sub of ['audio', 'art', 'disc']) mkdirSync(join(dir, sub));
  const files = new Set([...built.albums.flatMap((a) => [a.artPath, a.discPath ?? '']), ...built.tracks.map((t) => t.audioPath)]);
  for (const file of files) if (file && file !== missing) writeFileSync(join(dir, file), '');
  writeFileSync(join(dir, 'catalog.json'), JSON.stringify({ version: 1, artists: [], albums: [], tracks: [], bundledAudio: ['audio/bit-1.flac'] }));
  return dir;
}

describe('배포 스크립트 명령(scripts/catalog-publication.mjs)', () => {
  it('Supabase 설정이 없으면 생성한 catalog.json을 그대로 둡니다(지금 공개 데모)', async () => {
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_PUBLISHABLE_KEY;
    const dir = mediaDir();
    const before = readFileSync(join(dir, 'catalog.json'), 'utf8');
    await main(['apply', dir]);
    expect(readFileSync(join(dir, 'catalog.json'), 'utf8')).toBe(before);
    expect(logs.join('\n')).toContain('그대로 씁니다');
  });

  it('마지막 게시본을 반영하고, 공개 미디어에 없는 음원의 곡은 경고와 함께 뺍니다', async () => {
    withSupabase();
    const missing = built.tracks[0];
    const dir = mediaDir(missing.audioPath);
    global.fetch = jest.fn(async () => new Response(JSON.stringify([{ id: 9, catalog: built }]), { status: 200 }));
    await main(['apply', dir]);
    const written = JSON.parse(readFileSync(join(dir, 'catalog.json'), 'utf8'));
    expect(written.publication).toBe(9);
    expect(written.bundledAudio).toEqual(['audio/bit-1.flac']);
    expect(written.tracks.some((t: { id: string }) => t.id === missing.id)).toBe(false);
    expect(logs.some((line) => line.startsWith('::warning::'))).toBe(true);
  });

  it('게시본을 받지 못하면(오류 응답) 실패해 배포를 멈춥니다', async () => {
    withSupabase();
    global.fetch = jest.fn(async () => new Response('', { status: 500 }));
    await expect(main(['apply', mediaDir()])).rejects.toThrow('게시본을 받지 못했습니다. (500)');
  });

  it('형식이 어긋난 게시본은 반영하지 않고 실패합니다', async () => {
    withSupabase();
    global.fetch = jest.fn(async () => new Response(JSON.stringify([{ id: 1, catalog: { ...built, version: 2 } }]), { status: 200 }));
    await expect(main(['apply', mediaDir()])).rejects.toThrow();
  });

  it('새 게시본이 공개 카탈로그와 다를 때만 changed=true를 남깁니다', async () => {
    withSupabase();
    const output = join(mkdtempSync(join(tmpdir(), 'gaon-out-')), 'out');
    process.env.GITHUB_OUTPUT = output;
    global.fetch = jest.fn(async (input: RequestInfo | URL) =>
      String(input).includes('/rest/v1/')
        ? new Response(JSON.stringify([{ id: 4, catalog: built }]), { status: 200 })
        : new Response(JSON.stringify({ publication: 3 }), { status: 200 }),
    );
    await main(['check', 'https://media.test/catalog.json']);
    expect(readFileSync(output, 'utf8')).toBe('changed=true\n');
  });

  it('공개 카탈로그를 읽지 못해도 게시본이 있으면 바뀐 것으로 보고, 게시본이 없으면 바뀌지 않은 것으로 봅니다', async () => {
    withSupabase();
    global.fetch = jest.fn(async (input: RequestInfo | URL) =>
      String(input).includes('/rest/v1/') ? new Response('[]', { status: 200 }) : Promise.reject(new TypeError('offline')),
    );
    await main(['check', 'https://media.test/catalog.json']);
    expect(logs.join('\n')).toContain('changed=false');
  });

  it('모르는 명령은 사용법을 알립니다', async () => {
    await expect(main(['publish', ''])).rejects.toThrow('사용법');
  });
});
