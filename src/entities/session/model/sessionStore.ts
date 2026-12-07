// 지금 로그인 상태를 정하는 곳입니다. 세 가지 로그인(Supabase, 데모, 소유자)을 하나의 세션 모양으로 맞춰 화면에 내줍니다.

import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Session } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { getSupabase } from '@/shared/api';
import { SUPABASE_ENABLED } from '@/shared/config';
import { secureStorage } from '@/shared/lib';

/**
 * - supabase: 실제 소셜 로그인 (키가 있는 빌드)
 * - demo: 서버에 가지 않는 데모 로그인 (키가 없는 빌드)
 * - owner: 소유자 GitHub 토큰 로그인. 보관함을 비공개 Gist에 저장합니다.
 */
export type SessionKind = 'supabase' | 'demo' | 'owner';
// 화면이 쓰는 세션 모양입니다. 어떤 로그인이든 이 네 값으로 맞춥니다.
export type AppSession = { kind: SessionKind; userId: string; name: string; provider: string };

type SessionState = {
  session: AppSession | null;
  /** 저장된 로그인 정보를 다 읽었는지입니다. 다 읽기 전에는 계정 구역을 그리지 않습니다. */
  ready: boolean;
};

// 화면이 구독하는 스토어입니다. 값은 아래 resolve가 계산해 넣습니다.
export const useSessionStore = create<SessionState>(() => ({ session: null, ready: false }));

// 이 기기에만 저장하는 로그인(데모, 소유자)입니다.
type LocalAuth = {
  demo: { provider: string } | null;
  /** 토큰은 여기 두지 않고 암호화 저장소에 따로 둡니다. */
  owner: { login: string } | null;
};

// 소유자 토큰을 암호화 저장소에 넣는 키와, 메모리에 올려 둔 토큰입니다.
const OWNER_TOKEN_KEY = 'gaon-owner-token';
let ownerToken: string | null = null;
let ownerTokenLoaded = false;

/** 데모와 소유자 로그인은 이 기기에만 저장합니다. */
const useLocalAuth = create<LocalAuth>()(
  persist((): LocalAuth => ({ demo: null, owner: null }), { name: 'gaon-local-auth', storage: createJSONStorage(() => AsyncStorage) }),
);

// Supabase의 세션과 "다 읽었는지"입니다. 로그인 서버가 없는 빌드는 읽을 것이 없어 처음부터 준비됨입니다.
let supabaseSession: Session | null = null;
let supabaseReady = !SUPABASE_ENABLED;

// Supabase 세션에서 화면에 보여 줄 이름을 고릅니다. 서비스마다 이름이 든 필드가 달라 차례로 찾아 첫 번째 글자를 씁니다.
function fromSupabase(session: Session): AppSession {
  const meta = session.user.user_metadata as Record<string, unknown>;
  const name = [meta.name, meta.full_name, meta.user_name, meta.preferred_username, session.user.email].find(
    (value): value is string => typeof value === 'string' && value.length > 0,
  );
  return { kind: 'supabase', userId: session.user.id, name: name ?? '이름 없음', provider: String(session.user.app_metadata.provider ?? '') };
}

/** 소유자, 실제 로그인, 데모 순으로 지금 로그인을 정합니다. 재료가 바뀔 때마다 불러 스토어를 갱신합니다. */
function resolve() {
  const { demo, owner } = useLocalAuth.getState();
  const session: AppSession | null = owner && ownerToken
    ? { kind: 'owner', userId: `github:${owner.login}`, name: owner.login, provider: 'github' }
    : supabaseSession
      ? fromSupabase(supabaseSession)
      : demo
        ? { kind: 'demo', userId: 'demo', name: '데모 사용자', provider: demo.provider }
        : null;
  // 세 곳(Supabase, 소유자 토큰, 이 기기의 로그인)을 모두 읽어야 준비가 끝납니다.
  const ready = supabaseReady && ownerTokenLoaded && useLocalAuth.persist.hasHydrated();
  useSessionStore.setState({ session, ready });
}

// 여러 번 불러도 한 번만 시작하게 하는 표시입니다.
let started = false;

/** 앱을 켤 때 한 번 부릅니다. 저장된 로그인을 읽고 바뀔 때마다 따라갑니다. */
export function startSession() {
  if (started) return;
  started = true;
  // 이 기기의 로그인이 바뀌면 다시 계산합니다.
  useLocalAuth.subscribe(resolve);
  // 소유자 토큰을 읽습니다. 성공하든 실패하든(finally) "읽었다"고 표시해 준비가 멈추지 않게 합니다.
  void secureStorage
    .getItem(OWNER_TOKEN_KEY)
    .then((token) => {
      ownerToken = token;
    })
    .finally(() => {
      ownerTokenLoaded = true;
      resolve();
    });
  // 저장된 값을 이미 읽었으면 바로, 아니면 다 읽은 뒤에 계산합니다.
  if (useLocalAuth.persist.hasHydrated()) resolve();
  else useLocalAuth.persist.onFinishHydration(resolve);
  // 여기부터는 로그인 서버가 있는 빌드에서만 실행합니다.
  if (!SUPABASE_ENABLED) return;
  void getSupabase()
    .catch(() => null)
    .then((client) => {
      // SDK를 받지 못하면 로그인 없이 쓸 수 있게 준비를 끝냅니다. 다음에 다시 시도합니다.
      if (!client) {
        supabaseReady = true;
        resolve();
        return;
      }
      // 로그인 이벤트가 더 새로운 정보라, 이벤트를 받은 뒤 도착한 저장 세션은 쓰지 않습니다.
      let eventSeen = false;
      // 로그인·로그아웃·토큰 갱신 때마다 불립니다.
      client.auth.onAuthStateChange((_event, session) => {
        eventSeen = true;
        supabaseSession = session;
        supabaseReady = true;
        resolve();
      });
      // 저장된 세션을 읽지 못해도(예외든 오류 응답이든) 로그아웃한 상태로 준비를 끝내, 계정 구역이 비지 않게 합니다.
      void client.auth
        .getSession()
        .then(({ data, error }) => {
          if (!error && !eventSeen) supabaseSession = data.session;
        })
        .catch(() => undefined)
        .finally(() => {
          supabaseReady = true;
          resolve();
        });
      // 앱이 화면에 있을 때만 로그인을 갱신합니다(백그라운드에서 배터리를 쓰지 않게). 웹은 SDK가 스스로 합니다.
      if (Platform.OS !== 'web') {
        AppState.addEventListener('change', (state) => {
          if (state === 'active') void client.auth.startAutoRefresh();
          else void client.auth.stopAutoRefresh();
        });
      }
    });
}

// 데모 로그인을 켜고 끕니다. null이면 로그아웃입니다.
export function setDemoSession(provider: string | null) {
  useLocalAuth.setState({ demo: provider ? { provider } : null });
}

// 소유자 로그인을 켜고 끕니다. 토큰은 암호화 저장소에, 계정 이름만 일반 저장소에 둡니다.
export async function setOwnerSession(owner: { login: string; token: string } | null) {
  ownerToken = owner?.token ?? null;
  if (owner) await secureStorage.setItem(OWNER_TOKEN_KEY, owner.token);
  else await secureStorage.removeItem(OWNER_TOKEN_KEY);
  useLocalAuth.setState({ owner: owner ? { login: owner.login } : null });
}

/** 소유자 로그인의 GitHub 토큰입니다. 소유자가 아니면 null입니다. */
export function getOwnerToken() {
  return useLocalAuth.getState().owner ? ownerToken : null;
}
