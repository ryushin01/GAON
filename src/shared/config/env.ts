// 빌드할 때 정해지는 값(환경 변수)을 한곳에서 읽어 이름 붙인 상수로 내보내는 파일입니다.
// 화면 코드가 process.env를 직접 읽지 않고 이 파일만 보게 하면, 기본값과 가공 규칙이 한 군데에 모입니다.
// EXPO_PUBLIC_ 으로 시작하는 변수만 앱 번들에 들어갑니다. 번들은 누구나 열어 볼 수 있으니 비밀값은 절대 넣지 않습니다.

/** 공개 미디어(카탈로그 JSON과 FLAC)의 기본 주소입니다. 설치한 앱도 접속할 수 있도록 공개 주소를 기본값으로 둡니다. */
const DEFAULT_MEDIA_BASE_URL = 'https://ryushin01.github.io/GAON/media';

/**
 * 실제로 쓰는 미디어 주소입니다. 개발 중에는 .env.local로 로컬 서버(http://localhost:8787)를 가리키게 바꿉니다.
 * `??`는 왼쪽이 null·undefined일 때만 오른쪽을 씁니다. 끝의 `/`는 떼어 내 `${MEDIA_BASE_URL}/경로`가 `//`로 겹치지 않게 합니다.
 */
export const MEDIA_BASE_URL = (process.env.EXPO_PUBLIC_MEDIA_BASE_URL ?? DEFAULT_MEDIA_BASE_URL).replace(/\/$/, '');

/** 로그인 서버(Supabase) 주소와 공개용 키입니다. 값이 없으면 빈 글자로 두어 아래에서 "꺼짐"으로 판단합니다. */
export const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
export const SUPABASE_PUBLISHABLE_KEY = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';
/** 둘 다 있어야 로그인과 보관함 동기화를 켭니다. 하나라도 없으면(공개 데모) 데모 로그인으로 동작합니다. */
export const SUPABASE_ENABLED = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

/** 개인정보 처리방침은 어느 플랫폼에서나 같은 공개 주소로 엽니다. */
export const PRIVACY_POLICY_URL = 'https://ryushin01.github.io/GAON/privacy.html';

/** 이 GitHub 계정의 토큰으로만 소유자 로그인을 받습니다. 보관함은 그 계정의 비공개 Gist에 저장합니다. */
export const OWNER_GITHUB_LOGIN = 'ryushin01';

/**
 * 웹 빌드를 올린 기본 경로입니다(app.json `experiments.baseUrl`). GitHub Pages는 `/GAON`, 로컬과 PC 앱은 빈 값입니다.
 * Expo가 빌드할 때 `process.env.EXPO_BASE_URL`에 넣어 줍니다.
 */
export const WEB_BASE_PATH = (process.env.EXPO_BASE_URL ?? '').replace(/\/$/, '');

/**
 * 앱에 든 정적 파일(public/)의 주소를 기본 경로 아래로 만듭니다. 예: `fonts/lato.css` → `/GAON/fonts/lato.css`
 * `/fonts/…`처럼 루트 경로로 적으면 Pages(`/GAON` 아래)에서 404가 나므로, 정적 파일은 꼭 이 함수로 부릅니다.
 */
export function webAssetPath(path: string): string {
  // 앞에 붙은 `/`를 떼고 붙여, `fonts/a.css`와 `/fonts/a.css` 어느 쪽으로 넘겨도 같은 결과가 나오게 합니다.
  return `${WEB_BASE_PATH}/${path.replace(/^\//, '')}`;
}
