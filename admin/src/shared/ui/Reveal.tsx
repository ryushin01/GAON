// 화면에 들어올 때 떠오르는 등장 효과입니다.

import { useCallback, useState, type ElementType, type ReactNode } from 'react';

// as로 어떤 태그로 그릴지 고릅니다(기본 div). delay는 떠오르기 전에 기다리는 시간(초)입니다.
type Props = { as?: ElementType; delay?: number; className?: string; children: ReactNode };

/** 화면에 들어오면 천천히 떠오릅니다(0.9s). 동작 줄이기 설정이면 바로 보입니다(CSS가 처리). */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children }: Props) {
  const [shown, setShown] = useState(false);
  // ref 콜백입니다. 요소가 화면에 붙을 때 React가 이 함수를 요소와 함께 부르고, 돌려준 함수는 요소가 사라질 때 부릅니다(React 19의 ref 정리 함수).
  // useRef + useEffect로 나눠 쓰던 것을 한곳에 모을 수 있습니다. useCallback으로 같은 함수를 유지해 렌더마다 다시 걸리지 않게 합니다.
  const observe = useCallback((node: HTMLElement | null) => {
    // 지켜볼 수 없는 환경(테스트 등)에서는 바로 보여 줍니다.
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    // IntersectionObserver는 요소가 화면에 들어왔는지 알려 줍니다(스크롤 이벤트를 직접 듣는 것보다 가볍습니다).
    // 한 번 보이면 더 지켜보지 않습니다. rootMargin으로 화면 아래 8% 안쪽에 들어왔을 때 보이게 합니다.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    // 보였는지는 data-shown으로, 지연은 CSS 변수로 넘기고 움직임은 CSS가 맡습니다.
    <Tag ref={observe} className={`reveal ${className}`.trim()} data-shown={shown} style={{ '--delay': `${delay}s` }}>
      {children}
    </Tag>
  );
}
