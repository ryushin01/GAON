import 'react';

declare module 'react' {
  /** 모션 지연·별 반짝임 같은 CSS 변수를 style로 넘깁니다. */
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
