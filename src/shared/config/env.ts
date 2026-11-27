/** 설치한 앱도 접속할 수 있는 공개 주소가 기본값입니다. 개발 중에는 .env로 바꿉니다. */
const DEFAULT_MEDIA_BASE_URL = 'https://ryushin01.github.io/GAON/media';

export const MEDIA_BASE_URL = (process.env.EXPO_PUBLIC_MEDIA_BASE_URL ?? DEFAULT_MEDIA_BASE_URL).replace(/\/$/, '');

/** 둘 다 있어야 로그인과 보관함 동기화를 켭니다. 없으면 로그인 화면을 보여 주지 않습니다. */
export const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
export const SUPABASE_PUBLISHABLE_KEY = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';
export const SUPABASE_ENABLED = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

/** 개인정보 처리방침은 어느 플랫폼에서나 같은 공개 주소로 엽니다. */
export const PRIVACY_POLICY_URL = 'https://ryushin01.github.io/GAON/privacy.html';

/** 이 GitHub 계정의 토큰으로만 소유자 로그인을 받습니다. 보관함은 그 계정의 비공개 Gist에 저장합니다. */
export const OWNER_GITHUB_LOGIN = 'ryushin01';

/**
 * 웹 빌드를 올린 기본 경로입니다(app.json `experiments.baseUrl`, GitHub Pages는 `/GAON`, 로컬·PC 앱은 빈 값).
 * Expo가 빌드할 때 `process.env.EXPO_BASE_URL`에 넣어 줍니다.
 */
export const WEB_BASE_PATH = (process.env.EXPO_BASE_URL ?? '').replace(/\/$/, '');

/** 앱에 든 정적 파일(public/)의 주소를 기본 경로 아래로 만듭니다. 예: `fonts/lexend.css` → `/GAON/fonts/lexend.css` */
export function webAssetPath(path: string): string {
  return `${WEB_BASE_PATH}/${path.replace(/^\//, '')}`;
}
