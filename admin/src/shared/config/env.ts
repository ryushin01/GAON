/**
 * 빌드할 때 Vite(define)가 넣는 설정입니다. Jest에서는 process.env를 그대로 읽습니다.
 * 공개 데모(ADMIN_DEMO=1)에는 DB 접속 정보를 넣지 않습니다. Supabase 값은 공개용(publishable) 키만 씁니다.
 */
export const ADMIN_DEMO = process.env.GAON_ADMIN_DEMO === '1';
export const SUPABASE_URL = process.env.GAON_ADMIN_SUPABASE_URL ?? '';
export const SUPABASE_PUBLISHABLE_KEY = process.env.GAON_ADMIN_SUPABASE_PUBLISHABLE_KEY ?? '';
export const SUPABASE_READY = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);
/** 어드민을 올린 경로입니다. 끝에 /가 붙어 있습니다(예: /GAON/admin/). */
export const BASE_PATH = (process.env.GAON_ADMIN_BASE ?? '/').replace(/\/?$/, '/');

/** 어드민 빌드에 든 파일의 주소입니다. 예: media/art/bit.jpg → /GAON/admin/media/art/bit.jpg */
export function assetUrl(path: string): string {
  return `${BASE_PATH}${path.replace(/^\//, '')}`;
}
