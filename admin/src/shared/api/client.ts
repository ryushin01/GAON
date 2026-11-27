import { ADMIN_DEMO, SUPABASE_PUBLISHABLE_KEY, SUPABASE_READY, SUPABASE_URL } from '../config';

import { createDemoRepository } from './demoRepository';
import type { AdminRepository } from './repository';

let repository: Promise<AdminRepository> | null = null;

/**
 * 데모 모드(ADMIN_DEMO=1)면 이 브라우저에 저장하는 데모 저장소를, 아니면 Supabase 저장소를 씁니다.
 * Supabase 클라이언트는 데모가 아닐 때만 받습니다(공개 데모의 첫 묶음에 넣지 않음).
 */
export function getRepository(): Promise<AdminRepository> {
  repository ??= (async () => {
    if (ADMIN_DEMO) return createDemoRepository();
    if (!SUPABASE_READY) throw new Error('Supabase 주소와 공개 키가 없는 빌드입니다. 데모로 보려면 ADMIN_DEMO=1로 빌드해 주세요.');
    const [{ createClient }, { createSupabaseRepository }] = await Promise.all([import('@supabase/supabase-js'), import('./supabaseRepository')]);
    return createSupabaseRepository(createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: true, storageKey: 'gaon-admin-auth' } }));
  })();
  return repository;
}

/** 테스트에서 저장소를 바꿔 끼웁니다. */
export function setRepository(next: AdminRepository | null) {
  repository = next ? Promise.resolve(next) : null;
}
