import { useMemo } from 'react';

/** 별 위치를 늘 같게 만드는 의사 난수입니다. */
function random(seed: number) {
  let a = seed;
  return () => {
    a = (a * 16807) % 2147483647;
    return (a - 1) / 2147483646;
  };
}

/** 반짝이는 별(직접 그린 SVG). 장식이라 보조 기술에서 숨깁니다. */
export function Starfield({ count = 140, seed = 7 }: { count?: number; seed?: number }) {
  const stars = useMemo(() => {
    const next = random(seed);
    return Array.from({ length: count }, (_, i) => ({
      key: i,
      x: next() * 100,
      y: next() * 100,
      r: next() < 0.92 ? 0.06 + next() * 0.08 : 0.16 + next() * 0.1,
      o: 0.35 + next() * 0.6,
      d: 2.5 + next() * 3.5,
      delay: -next() * 6,
    }));
  }, [count, seed]);
  return (
    <svg className="starfield" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {stars.map((s) => (
        <circle key={s.key} cx={s.x} cy={s.y} r={s.r} style={{ '--o': s.o, '--d': `${s.d}s`, '--delay': `${s.delay}s` }} />
      ))}
    </svg>
  );
}

/** 강착 원반이 도는 블랙홀(CSS 그라디언트로 직접 그림). 장식입니다. */
export function BlackHole() {
  return (
    <div className="black-hole" aria-hidden="true">
      <div className="bh-disk" />
      <div className="bh-halo" />
      <div className="bh-core" />
      <div className="bh-front" />
    </div>
  );
}

export function ShootingStar() {
  return <div className="shooting-star" aria-hidden="true" />;
}

export function Eclipse() {
  return <div className="eclipse" aria-hidden="true" />;
}
