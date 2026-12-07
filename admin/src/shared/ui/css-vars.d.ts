// React의 style 타입을 넓히는 선언입니다.

import 'react';

declare module 'react' {
  /** 모션 지연·별 반짝임 같은 CSS 변수(`--이름`)를 style로 넘길 수 있게 합니다. 이 선언이 없으면 `style={{ '--delay': '1s' }}`가 타입 오류입니다. */
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
