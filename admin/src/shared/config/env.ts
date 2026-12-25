// 빌드할 때 정해지는 값입니다.

/**
 * 빌드할 때 Vite(define)가 넣는 설정입니다. Jest에서는 process.env를 그대로 읽습니다.
 * 공개 데모(ADMIN_DEMO=1)에는 DB 접속 정보를 넣지 않습니다. Supabase 값은 공개용(publishable) 키만 씁니다.
 */
export const SUPABASE_URL = process.env.GAON_ADMIN_SUPABASE_URL ?? '';
export const SUPABASE_PUBLISHABLE_KEY = process.env.GAON_ADMIN_SUPABASE_PUBLISHABLE_KEY ?? '';
// 주소와 키가 둘 다 있어야 운영 모드로 쓸 수 있습니다.
export const SUPABASE_READY = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);
/**
 * 데모 모드입니다. ADMIN_DEMO=1로 빌드했거나, Supabase 주소·공개 키가 없는 빌드(.env 없이 로컬에서 실행)면 켭니다.
 * 키가 있고 ADMIN_DEMO를 켜지 않았을 때만 운영(Supabase) 모드입니다.
 */
export const ADMIN_DEMO = process.env.GAON_ADMIN_DEMO === '1' || !SUPABASE_READY;
/**
 * 고른 음원(FLAC)을 이 기기에 저장할지입니다. 공개 데모(ADMIN_DEMO=1)는 흉내만 내고 저장하지 않습니다.
 * ADMIN_DEMO 없이 돌린 어드민(`pnpm admin:local`, 운영)만 저장합니다. 어느 쪽이든 파일을 밖으로 보내지 않습니다.
 */
export const KEEP_AUDIO = process.env.GAON_ADMIN_DEMO !== '1';
/** 어드민을 올린 경로입니다. 끝에 /가 붙어 있습니다(예: /GAON/admin/). 정규식 `/\/?$/`는 끝의 /가 있든 없든 /로 맞춥니다. */
export const BASE_PATH = (process.env.GAON_ADMIN_BASE ?? '/').replace(/\/?$/, '/');

/** 어드민 빌드에 든 파일의 주소입니다. 예: media/art/bit.jpg → /GAON/admin/media/art/bit.jpg */
export function assetUrl(path: string): string {
  return `${BASE_PATH}${path.replace(/^\//, '')}`;
}
