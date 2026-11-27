import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

type Props = { as?: ElementType; delay?: number; className?: string; children: ReactNode };

/** 화면에 들어오면 천천히 떠오릅니다(0.9s). 동작 줄이기 설정이면 바로 보입니다. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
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
    <Tag ref={ref} className={`reveal ${className}`.trim()} data-shown={shown} style={{ '--delay': `${delay}s` }}>
      {children}
    </Tag>
  );
}
