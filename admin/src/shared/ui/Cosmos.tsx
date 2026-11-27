import { useEffect, useMemo, useState } from 'react';

import { assetUrl } from '@admin/shared/config';

import { supportsWebGL2 } from './webgl';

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

/**
 * 입장 화면 뒤의 우주 배경입니다. singularitygroup.nl의 블랙홀 렌더링 코드(저작권자 허락을 받아 사용, admin/vendor/singularity)를
 * iframe(universe.html)으로 띄워, 입장 화면을 떠나면 렌더 루프와 WebGL 문맥이 함께 사라지게 합니다.
 * - 처음에는 같은 장면의 정지 이미지를 보여 주고, 장면이 그려지면 그 위로 겹칩니다(첫 화면 묶음에 3D 코드를 넣지 않음).
 * - WebGL2가 없거나 동작 줄이기를 켰으면 정지 이미지만 둡니다. 탭을 숨기면 브라우저가 iframe의 렌더(requestAnimationFrame)를 멈춥니다.
 * - 장식이라 보조 기술에서 숨기고 초점이 들어가지 않게 합니다. 바깥 요청 없이 이 빌드의 파일만 씁니다.
 */
export function UniverseBackdrop() {
  const [live, setLive] = useState(false);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    setLive(!reduce && supportsWebGL2());
  }, []);
  return (
    <div className="universe" aria-hidden="true">
      <picture>
        <source srcSet={assetUrl('media/universe/hero.avif')} type="image/avif" />
        <img className="universe-poster" src={assetUrl('media/universe/hero.webp')} alt="" decoding="async" />
      </picture>
      {live ? (
        <iframe
          className={shown ? 'universe-live is-shown' : 'universe-live'}
          src={assetUrl('universe.html')}
          title="장식용 우주 배경"
          tabIndex={-1}
          // 장면이 셰이더를 다 만들고 첫 장면을 그릴 시간을 두고 정지 이미지 위로 겹칩니다.
          onLoad={() => window.setTimeout(() => setShown(true), 1200)}
        />
      ) : null}
    </div>
  );
}

export function Eclipse() {
  return <div className="eclipse" aria-hidden="true" />;
}
