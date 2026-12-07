// 로그인 서버(Supabase) 클라이언트를 만드는 파일입니다. 키가 있는 빌드에서만, 처음 필요할 때 SDK를 받습니다.

import type { SupabaseClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

import { SUPABASE_ENABLED, SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../config';
import { onceAsync } from '../lib/onceAsync';

import { authStorage } from './authStorage';
// 불러오기만 하는 import입니다. React Native의 URL에 빠진 기능을 채웁니다(웹은 빈 파일).
import './urlPolyfill';

/** 앱과 PC 앱이 로그인 뒤 돌아오는 주소입니다. `gaon://`은 이 앱을 여는 전용 주소 체계입니다. */
export const AUTH_CALLBACK_URL = 'gaon://auth-callback';

/**
 * PC 앱(Electron)인지 봅니다. PC 앱은 웹 화면을 쓰지만, 로그인은 시스템 브라우저에서 하고 앱 주소로 돌아옵니다.
 * Electron의 preload가 window에 gaonAuth를 심어 두므로 그것이 있는지로 판단합니다.
 */
export function isDesktopApp() {
  return Platform.OS === 'web' && typeof window !== 'undefined' && 'gaonAuth' in window;
}

// SDK를 동적 import로 받아 클라이언트를 한 번만 만듭니다. 받지 못하면 onceAsync가 다음 요청에서 다시 받게 합니다.
const loadClient = onceAsync(() =>
  import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        // 세션을 저장할 곳입니다. 앱은 암호화해 저장하고(authStorage.ts), 웹은 브라우저 저장소를 씁니다(authStorage.web.ts).
        storage: authStorage,
        persistSession: true,
        autoRefreshToken: true,
        // PKCE는 로그인 코드를 가로채도 쓸 수 없게 하는 방식입니다. 앱·웹처럼 비밀값을 숨길 수 없는 곳에서 씁니다.
        flowType: 'pkce',
        // 웹은 돌아온 주소의 코드를 SDK가 바로 처리하고, 앱과 PC 앱은 우리가 직접 처리합니다(settings/model/signIn.ts).
        detectSessionInUrl: Platform.OS === 'web' && !isDesktopApp(),
      },
    }),
  ),
);

/**
 * 로그인 서버 클라이언트입니다. 키가 없는 빌드(공개 데모)에서는 null이고,
 * SDK를 처음 필요할 때 따로 받아 첫 화면에 싣지 않습니다. 받지 못하면 다음 요청에서 다시 받습니다.
 */
export function getSupabase(): Promise<SupabaseClient | null> {
  if (!SUPABASE_ENABLED) return Promise.resolve(null);
  return loadClient();
}
