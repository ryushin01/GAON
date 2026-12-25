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
/** 다른 기기가 먼저 저장해 거절되면 다시 받아 합쳐 올리기를 이만큼 되풀이합니다. */
const CONFLICT_RETRIES = 3;

/** 읽은 뒤에 다른 기기가 서버 보관함을 바꿔, 덮어쓰지 않고 거절된 저장입니다. */
class ConflictError extends Error {
  constructor() {
    super('다른 기기와 동시에 저장했습니다. 잠시 뒤 다시 맞춥니다.');
    this.name = 'ConflictError';
  }
}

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
  /** base는 방금 읽은 서버 보관함의 저장 시각입니다(없었으면 null). 그 뒤 서버가 바뀌었으면 ConflictError를 던집니다. */
  push: (data: LibrarySnapshot, base: string | null) => Promise<string>;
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
      push: async (data, base) => {
        const client = await connect();
        if (base == null) {
          // 줄이 없었으면 새로 만듭니다. 그 사이 다른 기기가 먼저 만들었으면 기본 키 중복(23505)이라 충돌로 봅니다.
          const { data: row, error } = await client.from('libraries').insert({ user_id: session.userId, data }).select('updated_at').single();
          if (error?.code === '23505') throw new ConflictError();
          if (error) throw error;
          return String(row.updated_at);
        }
        // 읽은 때의 저장 시각이 그대로일 때만 고칩니다(조건부 저장). 다른 기기가 먼저 저장했으면 고친 줄이 없어 충돌입니다.
        const { data: rows, error } = await client.from('libraries').update({ data }).eq('user_id', session.userId).eq('updated_at', base).select('updated_at');
        if (error) throw error;
        if (!rows?.length) throw new ConflictError();
        return String(rows[0].updated_at);
      },
    };
  }
  const token = session.kind === 'owner' ? getOwnerToken() : null;
  // Gist API에는 조건부 저장이 없어 base를 쓰지 못합니다(소유자 한 사람만 쓰는 저장소).
  if (token) return { pull: () => readLibraryGist(token), push: (data) => writeLibraryGist(token, data) };
  return null;
}

/** 서버에 저장하는 로그인의 사용자 id입니다. 로그아웃했거나 데모 로그인이면 null입니다. */
function syncUser(): string | null {
  const session = useSessionStore.getState().session;
  return session && session.kind !== 'demo' ? session.userId : null;
}

/** 서버에 저장하는 로그인인지입니다. */
function canSync() {
  return syncUser() !== null;
}

/** 서버와 한 번 맞춥니다. 도중에 계정이 바뀌면(stale) 받은 결과를 이 기기에 넣지 않고 끝냅니다. */
async function syncOnce(store: Remote, userId: string, stale: () => boolean) {
  const startVersion = localVersion;
  const row = await store.pull();
  // 받는 사이에 로그아웃했거나 다른 계정으로 바꿨으면, 이 계정의 보관함을 지금 기기(다른 계정)에 섞지 않습니다.
  if (stale()) return;
  const remote = row ? parseSnapshot(row.data) : null;
  // 서버 보관함을 읽지 못하면 덮어쓰지 않습니다. 새 버전 앱이 저장한 형식일 수 있습니다.
  if (row && !remote) throw new Error('서버 보관함의 형식을 읽지 못했습니다. 앱을 최신 버전으로 업데이트해 주세요.');
  const base = row?.updatedAt ?? null;
  let action = decideSync(useSyncMeta.getState(), userId, base);
  // 받아 오는 사이에 이 기기가 바뀌었으면 덮어쓰지 않고 합칩니다.
  if (action === 'pull' && localVersion !== startVersion) action = 'merge';
  /** 올린 뒤 맞춘 시각을 기억합니다. 올리는 사이에 이 기기가 또 바뀌었으면 바뀐 표시를 남겨 다시 올립니다. */
  const push = async (data: LibrarySnapshot) => {
    const version = localVersion;
    const syncedAt = await store.push(data, base);
    // 올리는 사이에 계정이 바뀌었으면 새 계정의 동기화 기록을 이전 계정 것으로 덮지 않습니다.
    if (!stale()) useSyncMeta.setState({ userId, syncedAt, dirty: localVersion !== version });
  };
  if (action === 'push') await push(snapshot());
  if (action === 'merge' && remote) {
    const merged = mergeLibraries(snapshot(), remote);
    apply(merged);
    await push(merged);
  }
  if (action === 'pull' && remote && row) {
    apply(remote);
    useSyncMeta.setState({ userId, syncedAt: row.updatedAt, dirty: false });
  }
}

// 진행 중인 동기화와 그 동기화를 시작한 계정입니다. 겹쳐 실행하지 않도록 기억합니다.
let running: Promise<void> | null = null;
let runningUser: string | null = null;

/** 서버와 이 기기의 보관함을 맞춥니다. 이미 맞추는 중이면 그 작업을 기다립니다. */
export function syncNow(): Promise<void> {
  // 이전 계정의 동기화가 아직 돌고 있으면 그 결과를 내 것으로 삼지 않고, 끝난 뒤 지금 계정으로 새로 맞춥니다.
  if (running && runningUser !== syncUser()) return running.then(() => syncNow());
  if (!running) runningUser = syncUser();
  // 진행 중인 것이 없을 때만 새로 시작합니다. `(async () => {…})()`는 만들자마자 실행하는 비동기 함수입니다.
  running ??= (async () => {
    const session = useSessionStore.getState().session;
    const store = session ? remoteFor(session) : null;
    if (!session || !store) return;
    const { userId } = session;
    /** 시작한 뒤에 계정이 바뀌었는지입니다. 바뀌었으면 결과·상태·오류를 모두 버립니다. */
    const stale = () => syncUser() !== userId;
    useSyncStatus.setState({ state: 'syncing', error: null });
    try {
      for (let attempt = 0; ; attempt += 1) {
        try {
          await syncOnce(store, userId, stale);
          break;
        } catch (cause) {
          if (!(cause instanceof ConflictError) || attempt >= CONFLICT_RETRIES || stale()) throw cause;
          // 다른 기기가 먼저 저장했습니다. 바뀐 표시를 남겨, 다시 받은 서버 보관함을 덮어쓰지 않고 합치게 합니다.
          useSyncMeta.setState({ dirty: true });
        }
      }
      if (!stale()) useSyncStatus.setState({ state: 'synced', at: Date.now() });
    } catch (cause) {
      if (stale()) return;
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
