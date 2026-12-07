import seedCatalog from '../../../../public/offline-media/catalog.json';

import { pad2 } from '../lib/format';

import { publicCatalogSchema, type CatalogDraft, type Member, type PublicCatalog } from './schema';

/** 앱에 든 데모 카탈로그(public/offline-media/catalog.json)입니다. 어드민 빌드에 함께 들어가 인터넷 없이도 보입니다. */
export function seedPublicCatalog(): PublicCatalog {
  return publicCatalogSchema.parse(seedCatalog);
}

export function draftFromCatalog(catalog: PublicCatalog): CatalogDraft {
  return {
    artists: catalog.artists.map((item) => ({ item, hidden: false })),
    albums: catalog.albums.map((item) => ({ item, hidden: false })),
    tracks: catalog.tracks.map((item) => ({ item, hidden: false })),
  };
}

export function chartFromCatalog(catalog: PublicCatalog): string[] {
  return catalog.tracks
    .filter((t) => t.rank != null)
    .sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0))
    .map((t) => t.id);
}

/** 같은 씨앗이면 같은 수열을 내는 의사 난수(mulberry32)입니다. 데모 사용자를 늘 같게 만듭니다. */
function random(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const NAMES = ['haneul', 'bom', 'yeoreum', 'gaeul', 'gyeoul', 'byeol', 'dal', 'bada', 'sup', 'nuri', 'saebyeok', 'noeul', 'iseul', 'garam', 'boram', 'dasom', 'arin', 'yuri', 'seoyun', 'jian', 'doha', 'sia', 'rowoon', 'eunsol'];
const HOUR_MS = 60 * 60 * 1000;

/** 데모 사용자 24명과 보관함입니다. 이메일은 예시 도메인(example.com)이고 실제 사람이 아닙니다. */
export function seedMembers(trackIds: string[], now: number): Member[] {
  const next = random(20261127);
  const pick = (count: number) => [...trackIds].sort(() => next() - 0.5).slice(0, count);
  return NAMES.map((name, index) => {
    const created = now - Math.round((20 + next() * 300) * 24 * HOUR_MS);
    // 넷 중 하나는 아직 동기화하지 않았고, 나머지는 몇 시간에서 며칠 전에 동기화했습니다.
    const synced = index % 4 === 3 ? null : now - Math.round((index % 3 === 0 ? 30 + next() * 200 : 0.2 + next() * 20) * HOUR_MS);
    const likedIds = pick(2 + Math.floor(next() * 14));
    return {
      id: `demo-${pad2(index + 1)}`,
      email: `${name}@example.com`,
      createdAt: new Date(created).toISOString(),
      lastSignInAt: new Date(synced ?? created).toISOString(),
      syncedAt: synced == null ? null : new Date(synced).toISOString(),
      library:
        synced == null
          ? null
          : {
              likedIds,
              recentIds: pick(5 + Math.floor(next() * 20)),
              playlists: Array.from({ length: Math.floor(next() * 3) }, (_, n) => ({ id: `pl-${index}-${n}`, name: `플레이리스트 ${n + 1}`, trackIds: pick(3 + Math.floor(next() * 8)) })),
            },
    };
  });
}
