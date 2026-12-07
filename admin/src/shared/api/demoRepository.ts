// 공개 데모의 저장소 구현입니다. 서버 없이 이 브라우저의 localStorage에만 저장합니다.

import { z } from 'zod';
import { createStore } from 'zustand/vanilla';

import type { AdminRepository, ItemKind } from './repository';
import {
  albumSchema,
  artistSchema,
  memberSchema,
  publicationSchema,
  publicCatalogSchema,
  trackSchema,
  type CatalogDraft,
  type Publication,
  type PublicCatalog,
} from './schema';
import { chartFromCatalog, draftFromCatalog, seedMembers, seedPublicCatalog } from './seed';

/** 데모 데이터는 이 키 하나로 이 브라우저에만 저장합니다. 「데이터 초기화」로 지웁니다. */
export const DEMO_STORAGE_KEY = 'gaon-admin-demo';
export const DEMO_EMAIL = 'admin@example.com';

// 항목 스키마를 "항목 + 숨김 여부" 스키마로 감싸는 도우미입니다. 제네릭 `<T extends z.ZodType>`으로 어떤 스키마든 받습니다.
const hiddenOf = <T extends z.ZodType>(item: T) => z.object({ item, hidden: z.boolean() });
// 저장하는 데모 상태 전체의 모양입니다.
const demoStateSchema = z.object({
  version: z.literal(1),
  signedIn: z.boolean(),
  draft: z.object({ artists: z.array(hiddenOf(artistSchema)), albums: z.array(hiddenOf(albumSchema)), tracks: z.array(hiddenOf(trackSchema)) }),
  chart: z.array(z.string()),
  members: z.array(memberSchema),
  publications: z.array(publicationSchema),
  lastPublished: publicCatalogSchema.nullable(),
});
type DemoState = z.infer<typeof demoStateSchema>;

// 처음 상태입니다. 앱에 든 카탈로그와 가상 사용자로 만듭니다.
function initialState(now: number): DemoState {
  const catalog = seedPublicCatalog();
  return {
    version: 1,
    signedIn: false,
    draft: draftFromCatalog(catalog),
    chart: chartFromCatalog(catalog),
    members: seedMembers(
      catalog.tracks.map((t) => t.id),
      now,
    ),
    publications: [],
    lastPublished: catalog,
  };
}

/** 저장해 둔 값은 바깥 입력이라 모양을 검사하고, 맞지 않으면 처음 상태로 시작합니다. */
function load(storage: Storage | undefined, now: number): DemoState {
  try {
    const saved = storage?.getItem(DEMO_STORAGE_KEY);
    if (saved) {
      const parsed = demoStateSchema.safeParse(JSON.parse(saved));
      if (parsed.success) return parsed.data;
    }
  } catch {
  }
  return initialState(now);
}

/** 화면이 바뀐 것처럼 느껴질 만큼만 기다립니다(실제 서버가 없음을 숨기지 않되 깜빡임은 막음). */
const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

// 데모 저장소를 만듭니다. storage와 now를 인자로 받는 것은 테스트에서 가짜 저장소와 정해진 시각을 넣기 위해서입니다.
export function createDemoRepository(storage: Storage | undefined = globalThis.localStorage, now: () => number = Date.now): AdminRepository {
  // 화면 밖에서 쓰는 zustand 스토어입니다(vanilla). 상태를 메모리에 들고, 바뀔 때마다 localStorage에 씁니다.
  const store = createStore<DemoState>(() => load(storage, now()));
  // 상태를 바꾸고 저장합니다. 저장 공간이 모자라 실패해도 이번 화면에서는 바뀐 값을 씁니다.
  const save = (update: (state: DemoState) => DemoState) => {
    store.setState(update(store.getState()), true);
    try {
      storage?.setItem(DEMO_STORAGE_KEY, JSON.stringify(store.getState()));
    } catch {
    }
  };
  const draft = () => store.getState().draft;
  // 목록에서 맞는 항목을 새 값으로 바꾸고, 없으면 끝에 더합니다. `<T,>`의 쉼표는 tsx 파일이 아니어도 제네릭임을 분명히 하는 표기입니다.
  const replace = <T,>(list: { item: T; hidden: boolean }[], match: (item: T) => boolean, next: T) => {
    const index = list.findIndex(({ item }) => match(item));
    if (index === -1) return [...list, { item: next, hidden: false }];
    return list.map((entry, i) => (i === index ? { ...entry, item: next } : entry));
  };
  // 맞는 항목의 숨김 여부만 바꿉니다.
  const toggle = <T,>(list: { item: T; hidden: boolean }[], match: (item: T) => boolean, hidden: boolean) =>
    list.map((entry) => (match(entry.item) ? { ...entry, hidden } : entry));

  return {
    mode: 'demo',
    async getSession() {
      await tick();
      return store.getState().signedIn ? { email: DEMO_EMAIL, mode: 'demo' } : null;
    },
    async signIn() {
      await tick();
      save((s) => ({ ...s, signedIn: true }));
      return { email: DEMO_EMAIL, mode: 'demo' };
    },
    async signOut() {
      save((s) => ({ ...s, signedIn: false }));
    },
    async getCatalog(): Promise<CatalogDraft> {
      await tick();
      return draft();
    },
    // 가수를 저장합니다. 이름을 바꾸면 앨범·곡에 적힌 이름도 함께 바꿉니다.
    async saveArtist(artist, previousName) {
      await tick();
      const target = previousName ?? artist.name;
      save((s) => {
        const artists = replace(s.draft.artists, (a) => a.name === target, artist);
        const rename = (names: string[]) => (previousName && previousName !== artist.name ? names.map((n) => (n === previousName ? artist.name : n)) : names);
        return {
          ...s,
          draft: {
            artists,
            albums: s.draft.albums.map((e) => ({ ...e, item: { ...e.item, artists: rename(e.item.artists) } })),
            tracks: s.draft.tracks.map((e) => ({ ...e, item: { ...e.item, artists: rename(e.item.artists), featuring: rename(e.item.featuring) } })),
          },
        };
      });
    },
    async saveAlbum(album) {
      await tick();
      save((s) => ({ ...s, draft: { ...s.draft, albums: replace(s.draft.albums, (a) => a.id === album.id, album) } }));
    },
    async saveTrack(track) {
      await tick();
      save((s) => ({ ...s, draft: { ...s.draft, tracks: replace(s.draft.tracks, (t) => t.id === track.id, track) } }));
    },
    // 종류에 맞는 목록에서만 숨김을 바꿉니다.
    async setHidden(kind: ItemKind, id, hidden) {
      await tick();
      save((s) => ({
        ...s,
        draft: {
          artists: kind === 'artist' ? toggle(s.draft.artists, (a) => a.name === id, hidden) : s.draft.artists,
          albums: kind === 'album' ? toggle(s.draft.albums, (a) => a.id === id, hidden) : s.draft.albums,
          tracks: kind === 'track' ? toggle(s.draft.tracks, (t) => t.id === id, hidden) : s.draft.tracks,
        },
      }));
    },
    async getChart() {
      await tick();
      return store.getState().chart;
    },
    // TOP 100은 100곡까지만 저장합니다.
    async saveChart(trackIds) {
      await tick();
      save((s) => ({ ...s, chart: trackIds.slice(0, 100) }));
    },
    async getMembers() {
      await tick();
      return store.getState().members;
    },
    async getPublications() {
      await tick();
      return store.getState().publications;
    },
    async getLastPublished() {
      await tick();
      return store.getState().lastPublished;
    },
    // 게시본을 만듭니다. 번호는 마지막 번호 + 1이고, 기록은 최근 20개만 남깁니다.
    async publish(catalog: PublicCatalog): Promise<Publication> {
      await tick();
      const publication: Publication = {
        id: (store.getState().publications[0]?.id ?? 0) + 1,
        publishedAt: new Date(now()).toISOString(),
        tracks: catalog.tracks.length,
        albums: catalog.albums.length,
        artists: catalog.artists.length,
      };
      // 게시한 순위가 다음 게시의 「지난 순위」가 됩니다.
      const ranks = new Map(catalog.tracks.map((t) => [t.id, t.rank ?? null]));
      save((s) => ({
        ...s,
        publications: [publication, ...s.publications].slice(0, 20),
        lastPublished: catalog,
        draft: { ...s.draft, tracks: s.draft.tracks.map((e) => (ranks.has(e.item.id) ? { ...e, item: { ...e.item, rank: ranks.get(e.item.id) ?? null } } : e)) },
      }));
      return publication;
    },
    async importSeed() {
      await tick();
    },
    // 저장한 것을 지우고 처음 상태로 되돌립니다. 들어와 있는 상태(signedIn)는 유지해 화면에서 쫓겨나지 않게 합니다.
    async resetDemo() {
      const signedIn = store.getState().signedIn;
      try {
        storage?.removeItem(DEMO_STORAGE_KEY);
      } catch {
      }
      save(() => ({ ...initialState(now()), signedIn }));
    },
  };
}
