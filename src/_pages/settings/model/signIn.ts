// 로그인·로그아웃·계정 삭제의 실제 동작입니다. 플랫폼(웹, PC 앱, 모바일 앱)마다 로그인 창을 여는 방법이 달라 여기서 갈라집니다.

import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';

import { setDemoSession, setOwnerSession, type SessionKind } from '@/entities/session';
import { AUTH_CALLBACK_URL, fetchGitHubLogin, forgetLibraryGist, getSupabase, isDesktopApp } from '@/shared/api';
import { OWNER_GITHUB_LOGIN, SUPABASE_ENABLED } from '@/shared/config';

// 지원하는 소셜 로그인입니다.
export type SocialProvider = 'kakao' | 'google' | 'github';

// PC 앱의 preload가 window.gaonAuth로 내보내는 기능입니다. 시스템 브라우저에서 로그인하고 돌아온 주소를 돌려줍니다.
type DesktopAuth = { signIn: (url: string) => Promise<string> };

// 로그인 서버 클라이언트를 받습니다. 키가 없는 빌드에서는 쓸 수 없어 오류를 던집니다.
async function client() {
  const supabase = await getSupabase();
  if (!supabase) throw new Error('로그인을 쓸 수 없는 빌드입니다.');
  return supabase;
}

/** 돌아온 주소에서 코드를 꺼내 로그인을 끝냅니다. 코드를 세션으로 바꾸는 것이 PKCE의 마지막 단계입니다. */
export async function completeSignIn(callbackUrl: string, flowId?: string | null) {
  const url = new URL(callbackUrl);
  const params = new URLSearchParams(url.search);
  // 로그인 서버가 주소에 오류를 적어 보냈으면 그대로 알립니다.
  const failure = params.get('error_description') ?? params.get('error');
  if (failure) throw new Error(failure);
  const code = params.get('code');
  if (!code) throw new Error('로그인 응답에 코드가 없습니다.');
  const { error } = await (await client()).auth.exchangeCodeForSession(code, flowId ? { flowId } : undefined);
  if (error) throw error;
}

/**
 * 소셜 로그인을 시작합니다. 웹은 이 페이지로 돌아오고, PC 앱과 모바일 앱은
 * 시스템 브라우저에서 로그인한 뒤 앱 주소로 돌아옵니다. 사용자가 창을 닫으면 false를 돌려줍니다.
 */
export async function signIn(provider: SocialProvider): Promise<boolean> {
  // 로그인 서버가 없는 빌드는 서버에 가지 않고 데모 사용자로 들어갑니다.
  if (!SUPABASE_ENABLED) {
    setDemoSession(provider);
    return true;
  }
  const { auth } = await client();
  // 웹: 로그인 페이지로 이동했다가 지금 주소로 돌아옵니다. 돌아온 뒤의 처리는 SDK가 합니다.
  if (Platform.OS === 'web' && !isDesktopApp()) {
    const redirectTo = `${window.location.origin}${window.location.pathname}`;
    const { error } = await auth.signInWithOAuth({ provider, options: { redirectTo } });
    if (error) throw error;
    return true;
  }
  // PC 앱·모바일 앱: 페이지를 옮기지 않고 로그인 주소만 받습니다(skipBrowserRedirect).
  const { data, error } = await auth.signInWithOAuth({ provider, options: { redirectTo: AUTH_CALLBACK_URL, skipBrowserRedirect: true } });
  if (error) throw error;
  // PC 앱: 시스템 브라우저에서 로그인하고, 앱으로 돌아온 주소를 받아 마무리합니다.
  if (isDesktopApp()) {
    const callback = await (window as unknown as { gaonAuth: DesktopAuth }).gaonAuth.signIn(data.url);
    await completeSignIn(callback, data.flowId);
    return true;
  }
  // 모바일 앱: 앱 안의 로그인 창을 엽니다. 사용자가 닫으면 성공이 아니므로 false를 돌려줍니다.
  const result = await WebBrowser.openAuthSessionAsync(data.url, AUTH_CALLBACK_URL);
  if (result.type !== 'success') return false;
  await completeSignIn(result.url, data.flowId);
  return true;
}

/** 소유자의 GitHub 토큰으로 로그인합니다. 토큰 주인이 소유자 계정이 아니면 거절합니다. */
export async function signInOwner(token: string) {
  const trimmed = token.trim();
  if (!trimmed) throw new Error('토큰을 입력해 주세요.');
  const login = await fetchGitHubLogin(trimmed);
  if (login.toLowerCase() !== OWNER_GITHUB_LOGIN.toLowerCase()) throw new Error('이 앱의 소유자 계정이 아닙니다.');
  await setOwnerSession({ login, token: trimmed });
}

// 로그인 종류에 맞게 로그아웃합니다. 소유자는 토큰과 찾아 둔 Gist를 지우고, 데모는 이 기기의 표시만 지웁니다.
export async function signOut(kind: SessionKind) {
  if (kind === 'owner') {
    await setOwnerSession(null);
    forgetLibraryGist();
    return;
  }
  if (kind === 'demo') {
    setDemoSession(null);
    return;
  }
  const { error } = await (await client()).auth.signOut();
  if (error) throw error;
}

/** 계정과 서버의 보관함을 지웁니다. 이 기기의 보관함은 그대로 둡니다. 지우는 일은 서버의 함수(RPC)가 합니다. */
export async function deleteAccount() {
  const supabase = await client();
  const { error } = await supabase.rpc('delete_my_account');
  if (error) throw error;
  await supabase.auth.signOut({ scope: 'local' });
}
