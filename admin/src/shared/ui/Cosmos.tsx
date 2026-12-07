// 어드민의 우주 꾸밈(별, 입장 화면의 블랙홀 배경, 꼬리글의 일식)입니다. 모두 장식이라 보조 기술에서 숨깁니다.

import { useEffect, useMemo, useState } from 'react';

import { assetUrl } from '@admin/shared/config';

import { UNIVERSE_DRAWN } from './webgl';

/** 별 위치를 늘 같게 만드는 의사 난수입니다. 씨앗이 같으면 같은 별이 나와 스크린샷 비교가 흔들리지 않습니다. */
function random(seed: number) {
  let a = seed;
  return () => {
    a = (a * 16807) % 2147483647;
    return (a - 1) / 2147483646;
  };
}

/** 반짝이는 별(직접 그린 SVG). 장식이라 보조 기술에서 숨깁니다. */
export function Starfield({ count = 140, seed = 7 }: { count?: number; seed?: number }) {
  // 별의 위치·크기·밝기·반짝임 속도를 한 번만 계산합니다. 대부분은 작은 별이고 가끔(8%) 큰 별이 섞입니다.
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
        // 별마다 다른 값은 CSS 변수(--o, --d, --delay)로 넘기고, 반짝임 애니메이션은 CSS가 맡습니다.
        <circle key={s.key} cx={s.x} cy={s.y} r={s.r} style={{ '--o': s.o, '--d': `${s.d}s`, '--delay': `${s.delay}s` }} />
      ))}
    </svg>
  );
}

/**
 * 입장 화면 뒤의 우주 배경입니다. singularitygroup.nl의 블랙홀 렌더링 코드(저작권자 허락을 받아 사용, admin/vendor/singularity)를
 * iframe(universe.html)으로 띄워, 입장 화면을 떠나면 렌더 루프와 WebGL 문맥이 함께 사라지게 합니다.
 * - 같은 장면의 정지 이미지를 먼저 보여 주고, iframe이 장면을 그렸다고 알려 오면 그 위로 겹칩니다(첫 화면 묶음에 3D 코드를 넣지 않음).
 * - 동작 줄이기·WebGL2 없음·소프트웨어 렌더링이면 iframe이 장면을 그리지 않아 정지 이미지만 남습니다(universe.ts).
 * - 탭을 숨기면 브라우저가 iframe의 렌더(requestAnimationFrame)를 멈춥니다. 장식이라 보조 기술에서 숨기고 초점이 들어가지 않게 합니다.
 */
export function UniverseBackdrop() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      // 메시지는 누구나 보낼 수 있어, 같은 출처에서 온 약속된 메시지만 받습니다.
      if (event.origin === window.location.origin && event.data === UNIVERSE_DRAWN) setShown(true);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);
  return (
    <div className="universe" aria-hidden="true">
      {/* 브라우저가 AVIF를 알면 AVIF를, 모르면 WebP를 받습니다. */}
      <picture>
        <source srcSet={assetUrl('media/universe/hero.avif')} type="image/avif" />
        <img className="universe-poster" src={assetUrl('media/universe/hero.webp')} alt="" decoding="async" />
      </picture>
      <iframe className={shown ? 'universe-live is-shown' : 'universe-live'} src={assetUrl('universe.html')} title="장식용 우주 배경" tabIndex={-1} />
    </div>
  );
}

// 꼬리글의 일식입니다. 모양은 CSS가 그립니다.
export function Eclipse() {
  return <div className="eclipse" aria-hidden="true" />;
}
