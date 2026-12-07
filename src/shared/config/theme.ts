// 디자인 토큰(간격, 모서리, 글꼴, 색)을 정의하는 파일입니다.
// 색을 화면 코드에 직접 적지 않고 이 토큰만 쓰면, 라이트·다크 테마가 한 번에 바뀌고 대비 기준도 한곳에서 지킬 수 있습니다.

import { Platform } from 'react-native';

// 간격 단위입니다. `as const`를 붙이면 값이 number가 아니라 4, 8… 그대로의 리터럴 타입이 되고 고칠 수 없게 됩니다.
const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
/** 관제 화면처럼 모서리를 굴리지 않습니다. 원형이 필요한 곳만 pill을 씁니다. */
const radius = { sm: 0, md: 0, lg: 0, pill: 999 } as const;

/**
 * 기본 글꼴입니다. 웹과 PC 앱은 영문·숫자 Lato, 한글 함렛(줄인 파일 이름 GaonSans, pnpm fonts로 만듦)이고,
 * RootLayout이 글꼴 CSS를 붙이기 전에는 운영체제 산세리프로 보입니다.
 * 모바일 앱은 글꼴 하나로 한글과 영문을 함께 그려야 해서 영문이 들어 있는 LINE Seed를 씁니다(sansFont).
 * Platform.select는 지금 플랫폼에 맞는 값을 고릅니다. 앱(default)은 글꼴 이름을 sansFont가 따로 정해서 undefined입니다.
 */
export const SANS_FONT = Platform.select({
  web: '"Lato", "GaonSans", system-ui, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "Segoe UI", sans-serif',
  default: undefined,
});

// CSS의 font-weight 값입니다. 숫자가 아니라 글자인 것은 React Native의 fontWeight 타입이 글자를 받기 때문입니다.
type Weight = '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800';

/**
 * 기본 글꼴과 굵기를 함께 정합니다. 웹·PC는 글꼴 목록에 굵기를 그대로 주고,
 * 모바일 앱은 굵기마다 따로 넣은 LINE Seed 파일을 고릅니다(fontWeight를 함께 주면 Android에서 이중으로 굵어짐).
 * thin은 큰 제목처럼 가늘게 보여야 할 때만 Thin 파일을 쓰게 합니다(본문의 300은 Regular).
 * 돌려준 객체는 스타일에 `...sansFont('300')`처럼 펼쳐서 씁니다.
 */
export function sansFont(weight: Weight = '400', thin = false) {
  // 웹은 글꼴 하나가 여러 굵기를 갖고 있어 fontWeight만 넘기면 됩니다.
  if (Platform.OS === 'web') return { fontFamily: SANS_FONT, fontWeight: weight };
  // 앱은 굵기를 숫자로 바꿔 세 파일(Thin·Regular·Bold) 중 가장 가까운 것을 고릅니다.
  const value = Number(weight);
  const fontFamily = value >= 600 ? 'GaonSans-Bold' : thin || value <= 200 ? 'GaonSans-Thin' : 'GaonSans-Regular';
  return { fontFamily };
}

/** 라벨, 수치, 명령줄에 쓰는 고정폭 글꼴(Nanum Gothic Coding)입니다. 웹은 받지 못했을 때를 위해 대체 글꼴 목록을 뒤에 답니다. */
export const MONO_FONT = Platform.select({
  web: 'GaonMono, ui-monospace, "SF Mono", Menlo, Consolas, D2Coding, monospace',
  default: 'GaonMono',
});

// 라이트 테마의 색입니다. 이름은 "어디에 쓰는지"(역할)로 지어, 다크 테마가 같은 이름에 다른 값을 넣을 수 있게 합니다.
const lightColors = {
  // 바탕 → 패널 → 표면 순으로 한 단계씩 위에 놓이는 면의 색입니다.
  bg: '#F4F4F5',
  panel: '#FFFFFF',
  surface: '#FAFAFA',
  surfaceStrong: '#E4E4E7',
  // 본문 글자와 덜 중요한 글자입니다. 둘 다 바탕과의 대비가 4.5:1을 넘습니다(WCAG 1.4.3).
  text: '#09090B',
  textMuted: '#52525B',
  /** 패널을 나누는 가는 선입니다. */
  border: '#D4D4D8',
  /** 입력칸과 버튼처럼 눌러야 하는 것의 테두리입니다. 바탕과 3:1 이상입니다(WCAG 1.4.11). */
  rule: '#71717A',
  // 대표 동작(채운 버튼)의 바탕과 그 위의 글자, 선택된 행의 옅은 바탕입니다.
  primary: '#09090B',
  onPrimary: '#FAFAFA',
  primaryMuted: '#E4E4E7',
  /** 준비됨, Hi-Res처럼 좋은 상태를 알리는 신호색입니다. */
  signal: '#03664A',
  /** 재생 중을 알리는 표시등 색입니다. */
  live: '#B91C1C',
  // 순위 상승·하락, 오류 색입니다. 색만으로 뜻을 전하지 않도록 화면에서는 늘 아이콘이나 글자를 함께 씁니다.
  rankUp: '#B91C1C',
  rankDown: '#1D4ED8',
  danger: '#B91C1C',
  // 디스크의 테두리와 가운데 허브 색입니다.
  discRim: '#A9A8A3',
  discHub: 'rgba(150, 155, 165, 0.9)',
} as const;

// 다크 테마의 색입니다. 라이트와 같은 이름을 모두 갖고 있어야 테마를 바꿔도 빠지는 색이 없습니다.
const darkColors = {
  bg: '#09090B',
  panel: '#0F0F12',
  surface: '#141417',
  surfaceStrong: '#1F1F23',
  text: '#FAFAFA',
  textMuted: '#A1A1AA',
  border: '#27272A',
  rule: '#71717A',
  primary: '#FAFAFA',
  onPrimary: '#09090B',
  primaryMuted: '#1F1F23',
  signal: '#10B981',
  live: '#EF4444',
  rankUp: '#F87171',
  rankDown: '#60A5FA',
  danger: '#F87171',
  discRim: '#6E6D68',
  discHub: 'rgba(120, 124, 132, 0.9)',
} as const;

// 두 색 묶음 중 하나를 뜻하는 타입입니다. `typeof 값`은 값에서 타입을 뽑아냅니다.
type Palette = typeof lightColors | typeof darkColors;

/**
 * 플레이어와 하단 재생 바(무대)의 색을 본문 색에서 만듭니다. 본문과 같은 바탕 위에 놓입니다.
 * 두 테마가 같은 규칙을 쓰므로 함수 하나로 모았습니다. `<T extends Palette>`는 넣은 색 묶음의 타입을 그대로 기억해 돌려줍니다.
 */
const stageOf = <T extends Palette>(colors: T) => ({ bg: colors.bg, surface: colors.surfaceStrong, text: colors.text, textMuted: colors.textMuted, accent: colors.text });

// Unistyles에 등록하는 테마입니다. 스타일 함수의 theme 인자로 이 객체가 들어옵니다.
export const lightTheme = {
  name: 'light',
  colors: {
    // `...`(펼침)으로 색을 모두 옮겨 담고, 무대 색을 덧붙입니다.
    ...lightColors,
    stage: stageOf(lightColors),
  },
  spacing,
  radius,
} as const;

// 다크 테마도 같은 모양입니다. spacing과 radius는 두 테마가 함께 씁니다.
export const darkTheme = {
  name: 'dark',
  colors: {
    ...darkColors,
    stage: stageOf(darkColors),
  },
  spacing,
  radius,
} as const;

// 화면 너비 구간입니다. 스타일에서 `{ xs: 40, md: 60 }`처럼 적으면 너비에 맞는 값이 쓰입니다.
export const breakpoints = { xs: 0, sm: 600, md: 900, lg: 1200 } as const;

/** 이 너비부터 상단 메뉴와 하단 플레이어 바를 씁니다. */
export const WIDE_LAYOUT_MIN_WIDTH = breakpoints.md;

// 두 테마 중 하나를 뜻하는 타입입니다. 테마를 인자로 받는 코드가 씁니다.
export type AppTheme = typeof lightTheme | typeof darkTheme;
