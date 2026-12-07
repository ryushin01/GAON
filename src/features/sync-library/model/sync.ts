// 보관함 동기화의 실행부입니다. 언제 서버와 맞출지(로그인했을 때, 보관함이 바뀌었을 때, 화면으로 돌아왔을 때)를 정하고,
// 무엇을 할지(올리기·받기·합치기)는 merge.ts의 순수 함수에 맡깁니다.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, Platform } from 'react-native';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { useLibraryStore } from '@/entities/library';
import { getOwnerToken, useSessionStore, type AppSession } from '@/entities/session';
import { forgetLibraryGist, getSupabase, readLibraryGist, writeLibraryGist } from '@/shared/api';

import { decideSync, mergeLibraries, parseSnapshot, type LibrarySnapshot, type SyncMeta } from './merge';

/** 마지막 변경 뒤 이만큼 기다렸다가 한 번에 올립니다(디바운스). 좋아요를 연달아 눌러도 요청은 한 번입니다. */
const PUSH_DELAY_MS = 1500;
/** 최근 재생만 바뀌었으면 곡이 넘어갈 때마다 올리지 않고 더 오래 모읍니다. */
const RECENT_PUSH_DELAY_MS = 30_000;

/** 이 기기가 어느 계정과 언제 맞췄는지 기억합니다. 앱을 다시 켜도 남도록 저장합니다. */
const useSyncMeta = create<SyncMeta>()(
  persist((): SyncMeta => ({ userId: null, syncedAt: null, dirty: false }), {
    name: 'gaon-library-sync',
    storage: createJSONStorage(() => AsyncStorage),
  }),
);

// 화면에 보여 줄 동기화 상태입니다.
type SyncStatus = { state: 'idle' | 'syncing' | 'synced' | 'error'; at: number | null; error: string | null };

export const useSyncStatus = create<SyncStatus>(() => ({ state: 'idle', at: null, error: null }));

// 서버에서 받은 보관함을 스토어에 넣는 중인지입니다. 이때의 변경은 사용자의 변경이 아니라 다시 올리지 않습니다.
let applying = false;
/** 이 기기의 보관함이 바뀔 때마다 늘어납니다. 동기화 도중에 바뀌었는지 가립니다. */
let localVersion = 0;

// 스토어에서 서버에 올릴 부분만 꺼냅니다(내 FLAC과 오프라인 저장은 이 기기의 것이라 올리지 않습니다).
function snapshot(): LibrarySnapshot {
  const { likedIds, likedAt, unlikedAt, recentIds, playlists, deletedPlaylistAt } = useLibraryStore.getState();
  return { likedIds, likedAt, unlikedAt, recentIds, playlists, deletedPlaylistAt };
}

// 받은 보관함을 스토어에 넣습니다. 넣는 동안 applying을 켜 두어 구독이 이 변경을 무시하게 합니다.
function apply(next: LibrarySnapshot) {
  applying = true;
  useLibraryStore.setState(next);
  applying = false;
}

// 서버 저장소의 공통 모양입니다. Supabase와 Gist가 같은 두 함수(받기, 올리기)를 갖습니다.
type Remote = {
  pull: () => Promise<{ data: unknown; updatedAt: string } | null>;
  push: (data: LibrarySnapshot) => Promise<string>;
};

/** 로그인 종류에 맞는 저장소입니다. 데모 로그인은 서버가 없어 null입니다. */
function remoteFor(session: AppSession): Remote | null {
  if (session.kind === 'supabase') {
    const connect = async () => {
      const client = await getSupabase();
      if (!client) throw new Error('로그인 서버를 쓸 수 없는 빌드입니다.');
      return client;
    };
    return {
      pull: async () => {
        const client = await connect();
        // 내 보관함 한 줄을 읽습니다. maybeSingle은 줄이 없어도 오류 없이 null을 돌려줍니다. 누구의 줄을 읽을 수 있는지는 서버의 RLS가 막습니다.
        const { data: row, error } = await client.from('libraries').select('data, updated_at').eq('user_id', session.userId).maybeSingle();
        if (error) throw error;
        return row ? { data: row.data as unknown, updatedAt: row.updated_at as string } : null;
      },
      push: async (data) => {
        const client = await connect();
        // upsert는 줄이 있으면 고치고 없으면 만듭니다. 저장한 시각을 돌려받습니다.
        const { data: row, error } = await client.from('libraries').upsert({ user_id: session.userId, data }).select('updated_at').single();
        if (error) throw error;
        return row.updated_at as string;
      },
    };
  }
  const token = session.kind === 'owner' ? getOwnerToken() : null;
  if (token) return { pull: () => readLibraryGist(token), push: (data) => writeLibraryGist(token, data) };
  return null;
}

/** 서버에 저장하는 로그인인지입니다. */
function canSync() {
  const session = useSessionStore.getState().session;
  return Boolean(session && session.kind !== 'demo');
}

/** 올리는 사이에 이 기기가 또 바뀌었으면 바뀐 표시를 남겨 다시 올립니다. */
async function push(remote: Remote, userId: string, data: LibrarySnapshot, version: number) {
  const syncedAt = await remote.push(data);
  useSyncMeta.setState({ userId, syncedAt, dirty: localVersion !== version });
}

// 진행 중인 동기화입니다. 겹쳐 실행하지 않도록 기억합니다.
let running: Promise<void> | null = null;

/** 서버와 이 기기의 보관함을 맞춥니다. 이미 맞추는 중이면 그 작업을 기다립니다. */
export function syncNow(): Promise<void> {
  // 진행 중인 것이 없을 때만 새로 시작합니다. `(async () => {…})()`는 만들자마자 실행하는 비동기 함수입니다.
  running ??= (async () => {
    const session = useSessionStore.getState().session;
    const store = session ? remoteFor(session) : null;
    if (!session || !store) return;
    const { userId } = session;
    useSyncStatus.setState({ state: 'syncing', error: null });
    try {
      const startVersion = localVersion;
      const row = await store.pull();
      const remote = row ? parseSnapshot(row.data) : null;
      // 서버 보관함을 읽지 못하면 덮어쓰지 않습니다. 새 버전 앱이 저장한 형식일 수 있습니다.
      if (row && !remote) throw new Error('서버 보관함의 형식을 읽지 못했습니다. 앱을 최신 버전으로 업데이트해 주세요.');
      let action = decideSync(useSyncMeta.getState(), userId, row?.updatedAt ?? null);
      // 받아 오는 사이에 이 기기가 바뀌었으면 덮어쓰지 않고 합칩니다.
      if (action === 'pull' && localVersion !== startVersion) action = 'merge';
      if (action === 'push') await push(store, userId, snapshot(), localVersion);
      if (action === 'merge' && remote) {
        const merged = mergeLibraries(snapshot(), remote);
        apply(merged);
        await push(store, userId, merged, localVersion);
      }
      if (action === 'pull' && remote && row) {
        apply(remote);
        useSyncMeta.setState({ userId, syncedAt: row.updatedAt, dirty: false });
      }
      useSyncStatus.setState({ state: 'synced', at: Date.now() });
    } catch (cause) {
      useSyncStatus.setState({ state: 'error', error: cause instanceof Error ? cause.message : '동기화하지 못했습니다.' });
    }
  })().finally(() => {
    // 끝나면 자리를 비우고, 동기화하는 동안 생긴 변경이 있으면 한 번 더 올립니다. 실패했을 때는 끝없이 되풀이하지 않게 멈춥니다.
    running = null;
    if (useSyncMeta.getState().dirty && canSync() && useSyncStatus.getState().state !== 'error') void syncNow();
  });
  return running;
}

/** 로그아웃하거나 계정을 지우면 다음 로그인 때 다시 합치도록 기록을 지웁니다. */
export function forgetSync() {
  forgetLibraryGist();
  useSyncMeta.setState({ userId: null, syncedAt: null, dirty: false });
  useSyncStatus.setState({ state: 'idle', at: null, error: null });
}

// 스토어가 저장된 값을 다 읽을 때까지 기다리는 Promise입니다.
function whenHydrated(store: { persist: { hasHydrated: () => boolean; onFinishHydration: (fn: () => void) => () => void } }) {
  return new Promise<void>((resolve) => {
    if (store.persist.hasHydrated()) resolve();
    else store.persist.onFinishHydration(() => resolve());
  });
}

// 시작한 동기화를 멈추는 함수입니다. null이면 아직 시작하지 않은 것입니다.
let stop: (() => void) | null = null;

/** 앱을 켤 때 한 번 부릅니다. 로그인하면 맞추고, 보관함이 바뀌면 잠시 뒤 올립니다. */
export function startLibrarySync() {
  if (stop) return;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let pushDelay = 0;
  let stopped = false;
  /** 기다리던 업로드를 바로 올립니다. 앱을 떠날 때 모아 둔 최근 재생을 잃지 않게 합니다. */
  const flush = () => {
    if (!timer) return;
    clearTimeout(timer);
    timer = undefined;
    if (canSync()) void syncNow();
  };
  let unsubscribeLibrary: (() => void) | undefined;
  const ready = Promise.all([whenHydrated(useLibraryStore), whenHydrated(useSyncMeta)]);

  let lastUser: string | undefined;
  // 로그인한 사용자가 바뀌었을 때만 움직입니다. 로그인하면 맞추고, 로그아웃하면 상태를 지웁니다.
  const follow = () => {
    const session = useSessionStore.getState().session;
    const userId = session && session.kind !== 'demo' ? session.userId : undefined;
    if (userId === lastUser) return;
    lastUser = userId;
    if (userId) {
      // 불러오기를 기다리는 사이에 멈췄으면 맞추지 않습니다.
      void ready.then(() => {
        if (!stopped) void syncNow();
      });
    }
    else useSyncStatus.setState({ state: 'idle', at: null, error: null });
  };
  // 세션 스토어를 구독하고, 지금 상태로도 한 번 실행합니다.
  const unsubscribeSession = useSessionStore.subscribe(follow);
  follow();

  void ready.then(() => {
    if (stopped) return;
    // 저장된 보관함을 불러오는 것은 사용자의 변경이 아니어서, 다 불러온 뒤부터 지켜봅니다.
    unsubscribeLibrary = useLibraryStore.subscribe((state, previous) => {
      if (applying) return;
      // 배열을 새로 만들어 넣는 방식(불변 갱신)이라 `===`로 "바뀌었는지"를 바로 알 수 있습니다.
      const recentOnly = state.likedIds === previous.likedIds && state.playlists === previous.playlists;
      if (recentOnly && state.recentIds === previous.recentIds) return;
      localVersion += 1;
      useSyncMeta.setState({ dirty: true });
      if (!canSync()) return;
      const delay = recentOnly ? RECENT_PUSH_DELAY_MS : PUSH_DELAY_MS;
      // 이미 더 일찍 올리기로 했으면 늦추지 않습니다. 최근 재생을 모으는 중이면 처음 정한 30초를 그대로 둬,
      // 곡을 계속 넘겨도 올리기가 끝없이 밀리지 않게 합니다.
      if (timer && (delay > pushDelay || (recentOnly && pushDelay === RECENT_PUSH_DELAY_MS))) return;
      clearTimeout(timer);
      pushDelay = delay;
      timer = setTimeout(() => {
        timer = undefined;
        void syncNow();
      }, delay);
    });
  });

  // 다른 기기에서 바꾼 내용을 다시 화면에 돌아왔을 때 받습니다. 웹은 탭이 보이는지로, 앱은 앱 상태로 알아냅니다.
  // 화면을 떠날 때는 모아 둔 업로드를 바로 올립니다.
  let removeFocus: () => void;
  if (Platform.OS === 'web') {
    const onVisible = () => {
      if (document.visibilityState === 'hidden') flush();
      else if (canSync()) void syncNow();
    };
    document.addEventListener('visibilitychange', onVisible);
    removeFocus = () => document.removeEventListener('visibilitychange', onVisible);
  } else {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background') flush();
      else if (state === 'active' && canSync()) void syncNow();
    });
    removeFocus = () => subscription.remove();
  }

  // 멈춤: 타이머와 구독을 모두 정리합니다.
  stop = () => {
    stopped = true;
    clearTimeout(timer);
    unsubscribeSession();
    unsubscribeLibrary?.();
    removeFocus();
    stop = null;
  };
}

/** 동기화를 멈추고 기다리던 업로드와 구독을 정리합니다. 테스트가 끝날 때 씁니다. */
export function stopLibrarySync() {
  stop?.();
}
