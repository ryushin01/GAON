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

const hiddenOf = <T extends z.ZodType>(item: T) => z.object({ item, hidden: z.boolean() });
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
    // 저장소를 못 읽으면 처음 상태로 씁니다.
  }
  return initialState(now);
}

/** 화면이 바뀐 것처럼 느껴질 만큼만 기다립니다(실제 서버가 없음을 숨기지 않되 깜빡임은 막음). */
const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

export function createDemoRepository(storage: Storage | undefined = globalThis.localStorage, now: () => number = Date.now): AdminRepository {
  const store = createStore<DemoState>(() => load(storage, now()));
  const save = (update: (state: DemoState) => DemoState) => {
    store.setState(update(store.getState()), true);
    try {
      storage?.setItem(DEMO_STORAGE_KEY, JSON.stringify(store.getState()));
    } catch {
      // 저장 공간이 모자라도 이번 화면에서는 바뀐 값을 씁니다.
    }
  };
  const draft = () => store.getState().draft;
  const replace = <T,>(list: { item: T; hidden: boolean }[], match: (item: T) => boolean, next: T) => {
    const index = list.findIndex(({ item }) => match(item));
    if (index === -1) return [...list, { item: next, hidden: false }];
    return list.map((entry, i) => (i === index ? { ...entry, item: next } : entry));
  };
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
    async saveArtist(artist, previousName) {
      await tick();
      const target = previousName ?? artist.name;
      save((s) => {
        const artists = replace(s.draft.artists, (a) => a.name === target, artist);
        // 이름을 바꾸면 앨범·곡에 적힌 이름도 함께 바꿉니다.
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
    async resetDemo() {
      const signedIn = store.getState().signedIn;
      try {
        storage?.removeItem(DEMO_STORAGE_KEY);
      } catch {
        // 지우지 못해도 아래에서 처음 상태로 덮어씁니다.
      }
      save(() => ({ ...initialState(now()), signedIn }));
    },
  };
}
