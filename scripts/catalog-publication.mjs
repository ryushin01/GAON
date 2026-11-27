// 어드민이 게시한 카탈로그(Supabase catalog_publications)를 공개 미디어의 catalog.json에 반영합니다.
// 배포 워크플로(deploy-media.yml)가 generate-media.py 다음에 부릅니다.
//
//   node scripts/catalog-publication.mjs apply site/media            # 마지막 게시본으로 catalog.json을 바꿈
//   node scripts/catalog-publication.mjs check <공개 catalog.json 주소>  # 새 게시본이 있으면 changed=true
//
// SUPABASE_URL·SUPABASE_PUBLISHABLE_KEY(공개용 키, 저장소 변수)가 없으면 아무것도 하지 않습니다(지금 공개 데모).
// 게시본은 바깥 입력이라 zod로 검사하고, 공개 미디어에 없는 음원·그림을 가리키는 곡·앨범은 뺍니다.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import { z } from 'zod';

const track = z.looseObject({
  id: z.string().regex(/^[a-z0-9-]+$/),
  albumId: z.string(),
  title: z.string().min(1),
  artists: z.array(z.string()).min(1),
  audioPath: z.string().regex(/^audio\/[a-z0-9-]+\.flac$/),
  artPath: z.string(),
  discPath: z.string().optional(),
  rank: z.number().int().positive().nullable().optional(),
});
const album = z.looseObject({ id: z.string(), title: z.string().min(1), artPath: z.string(), discPath: z.string().optional(), trackIds: z.array(z.string()) });
export const publicationSchema = z.object({
  id: z.number().int().positive(),
  catalog: z.looseObject({ version: z.literal(1), artists: z.array(z.looseObject({ name: z.string().min(1) })), albums: z.array(album), tracks: z.array(track) }),
});

/** 게시본을 공개 미디어에 맞춥니다. 파일이 없는 곡·앨범은 빼고, 뺀 까닭을 돌려줍니다. */
export function applyPublication(publication, generated, exists) {
  const warnings = [];
  const albums = publication.catalog.albums.filter((a) => {
    const ok = exists(a.artPath) && (!a.discPath || exists(a.discPath));
    if (!ok) warnings.push(`앨범 ${a.id}: 그림 파일이 공개 미디어에 없어 뺌`);
    return ok;
  });
  const albumIds = new Set(albums.map((a) => a.id));
  const tracks = publication.catalog.tracks.filter((t) => {
    const ok = albumIds.has(t.albumId) && exists(t.audioPath);
    if (!ok) warnings.push(`곡 ${t.id}: 앨범이나 음원(${t.audioPath})이 없어 뺌`);
    return ok;
  });
  const trackIds = new Set(tracks.map((t) => t.id));
  return {
    catalog: {
      ...publication.catalog,
      albums: albums.map((a) => ({ ...a, trackIds: a.trackIds.filter((id) => trackIds.has(id)) })),
      tracks,
      // 앱에 든 데모 곡 목록은 생성기 것을 그대로 둡니다.
      ...(generated.bundledAudio ? { bundledAudio: generated.bundledAudio } : {}),
      publication: publication.id,
    },
    warnings,
  };
}

async function latestPublication() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  const response = await fetch(`${url.replace(/\/$/, '')}/rest/v1/catalog_publications?select=id,catalog&order=id.desc&limit=1`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`게시본을 받지 못했습니다. (${response.status})`);
  const rows = z.array(z.unknown()).parse(await response.json());
  return rows.length ? publicationSchema.parse(rows[0]) : null;
}

/** 명령줄 진입점입니다. 테스트가 직접 부를 수 있게 내보냅니다. */
export async function main([command, target]) {
  if (command === 'check') {
    const latest = await latestPublication();
    let live = null;
    try {
      const response = await fetch(target, { signal: AbortSignal.timeout(30_000) });
      live = z.looseObject({ publication: z.number().optional() }).parse(await response.json()).publication ?? null;
    } catch {
      live = null;
    }
    const changed = latest != null && latest.id !== live;
    console.log(`게시본 ${latest?.id ?? '없음'}, 공개 카탈로그 ${live ?? '생성본'} → changed=${changed}`);
    if (process.env.GITHUB_OUTPUT) writeFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\n`, { flag: 'a' });
    return;
  }
  if (command !== 'apply' || !target) throw new Error('사용법: catalog-publication.mjs apply <미디어 폴더> | check <주소>');
  const latest = await latestPublication();
  if (!latest) {
    console.log('어드민 게시본이 없거나 Supabase 설정이 없어 생성한 catalog.json을 그대로 씁니다.');
    return;
  }
  const file = path.join(target, 'catalog.json');
  const generated = JSON.parse(readFileSync(file, 'utf8'));
  const { catalog, warnings } = applyPublication(latest, generated, (p) => existsSync(path.join(target, p)));
  for (const warning of warnings) console.warn(`::warning::${warning}`);
  writeFileSync(file, JSON.stringify(catalog));
  console.log(`게시본 ${latest.id}번을 반영했습니다. (곡 ${catalog.tracks.length}개, 앨범 ${catalog.albums.length}장)`);
}

// 테스트가 가져올 때는 실행하지 않습니다.
if ((process.argv[1] ?? '').endsWith('catalog-publication.mjs')) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
