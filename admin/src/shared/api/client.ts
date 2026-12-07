// 저장소를 고르는 곳입니다. 데모면 브라우저 저장소, 운영이면 Supabase 구현을 돌려줍니다.

import { ADMIN_DEMO, SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../config';

import { createDemoRepository } from './demoRepository';
import type { AdminRepository } from './repository';

// 한 번 만든 저장소(의 Promise)를 기억합니다.
let repository: Promise<AdminRepository> | null = null;

/**
 * 데모 모드(ADMIN_DEMO=1이거나 Supabase 키가 없는 빌드)면 이 브라우저에 저장하는 데모 저장소를, 아니면 Supabase 저장소를 씁니다.
 * Supabase 클라이언트는 데모가 아닐 때만 받습니다(공개 데모의 첫 묶음에 넣지 않음).
 */
export function getRepository(): Promise<AdminRepository> {
  // 처음 부를 때만 만듭니다. 동시에 여러 번 불러도 같은 Promise를 돌려주므로 저장소는 하나입니다.
  repository ??= (async () => {
    if (ADMIN_DEMO) return createDemoRepository();
    // 두 묶음(SDK와 Supabase 구현)을 동시에 받습니다. 배열 구조 분해 안에서 객체 구조 분해로 필요한 함수만 꺼냅니다.
    const [{ createClient }, { createSupabaseRepository }] = await Promise.all([import('@supabase/supabase-js'), import('./supabaseRepository')]);
    return createSupabaseRepository(createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: true, storageKey: 'gaon-admin-auth' } }));
  })();
  return repository;
}

/** 테스트에서 저장소를 바꿔 끼웁니다. */
export function setRepository(next: AdminRepository | null) {
  repository = next ? Promise.resolve(next) : null;
}
