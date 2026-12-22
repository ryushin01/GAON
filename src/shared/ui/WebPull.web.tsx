// 웹·PC 앱용 터치 당김(당겨서 새로 고침)입니다. react-native-web의 RefreshControl은 당김을 처리하지 않아 직접 만듭니다.
// RefreshButton이 함께 그리므로, 버튼이 있는 화면은 모두 당김이 버튼과 같은 onRefresh를 부릅니다.
// 터치 이벤트만 듣습니다. 마우스 휠·트랙패드 스크롤(PC 앱, 홈의 디스크 휠)은 당김이 되지 않습니다.

import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useUnistyles } from 'react-native-unistyles';

import { createPull, PULL_THRESHOLD } from './pullGesture';
import { Icon } from './Icon';
import type { Refresh } from './Refresh';
import { useLiveReducedMotion } from './useLiveReducedMotion';

const SIZE = 44;

export function WebPull({ refresh }: { refresh: Refresh }) {
  const { theme } = useUnistyles();
  const reduced = useLiveReducedMotion();
  const anchor = useRef<HTMLSpanElement>(null);
  const icon = useRef<HTMLSpanElement>(null);
  const [pull, setPull] = useState(0);
  // 버튼으로 새로 고칠 때는 버튼만 바뀌게, 당겨서 시작한 새로 고침만 위쪽 표시를 남깁니다.
  const [pulled, setPulled] = useState(false);
  const busy = pulled && refresh.refreshing;
  // 다 받으면(refreshing이 꺼지면) 표시를 거둡니다. 렌더 중에 고쳐 한 번 더 그리지 않게 합니다.
  if (pulled && !refresh.refreshing) setPulled(false);

  const run = useEffectEvent(() => {
    if (refresh.refreshing) return;
    setPulled(true);
    refresh.onRefresh();
  });

  useEffect(() => {
    // 브라우저 기본 당김(페이지 전체 다시 읽기)과 겹치지 않게 합니다. 화면마다 켜므로 되돌리지 않습니다.
    document.documentElement.style.overscrollBehaviorY = 'contain';
    document.body.style.overscrollBehaviorY = 'contain';

    const tracker = createPull();
    const start = (event: TouchEvent) => {
      const touch = event.touches[0];
      // 지나온 화면도 숨겨진 채 남아 있습니다. 지금 보이는 화면(id="main", useMainRegion)의 본문을 만질 때만 당김으로 봅니다.
      const main = anchor.current?.closest('[role="main"]');
      if (!touch || !(event.target instanceof Element) || main?.id !== 'main' || !main.contains(event.target)) return;
      // 재생 위치 같은 슬라이더와 입력칸을 끄는 것은 당김이 아닙니다.
      if (event.target.closest('[role="slider"], input, textarea')) return;
      tracker.begin(event.touches.length, touch.clientX, touch.clientY, event.target);
    };
    const move = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) setPull(tracker.move(touch.clientX, touch.clientY));
    };
    const end = () => {
      if (tracker.end()) run();
      setPull(0);
    };

    // 스크롤을 막지 않으므로 passive로 듣습니다(기본 당김은 overscroll-behavior로 끔).
    document.addEventListener('touchstart', start, { passive: true });
    document.addEventListener('touchmove', move, { passive: true });
    document.addEventListener('touchend', end);
    document.addEventListener('touchcancel', end);
    return () => {
      document.removeEventListener('touchstart', start);
      document.removeEventListener('touchmove', move);
      document.removeEventListener('touchend', end);
      document.removeEventListener('touchcancel', end);
    };
  }, []);

  useEffect(() => {
    const el = icon.current;
    // 동작 줄이기 설정이면 돌리지 않습니다(표시만 보임). CSP 때문에 CSS 대신 Web Animations API를 씁니다.
    if (!busy || reduced || !el || typeof el.animate !== 'function') return;
    const spin = el.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 800, iterations: Infinity });
    return () => spin.cancel();
  }, [busy, reduced]);

  // 새로 고치는 동안에는 임계 위치에 머뭅니다.
  const offset = busy ? PULL_THRESHOLD : pull;

  return (
    <>
      <span ref={anchor} hidden />
      {/* 스크롤 영역에 잘리지 않게 body에 그립니다. 진행·결과는 버튼의 status 영역이 읽어 주므로 장식입니다. */}
      {createPortal(
        <div
          aria-hidden="true"
          data-pull-indicator={busy ? 'refreshing' : offset > 0 ? 'pulling' : 'idle'}
          style={{
            position: 'fixed',
            top: 0,
            left: '50%',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: SIZE,
            height: SIZE,
            // 입력칸·버튼과 같은 각진 테두리(theme.radius는 0)와 패널 색을 씁니다.
            border: `1px solid ${theme.colors.rule}`,
            backgroundColor: theme.colors.panel,
            pointerEvents: 'none',
            opacity: Math.min(1, offset / PULL_THRESHOLD),
            transform: `translate(-50%, ${offset - SIZE}px)`,
            // 손가락을 따라갈 때는 바로, 놓았을 때만 부드럽게 돌아갑니다(동작 줄이기 설정이면 바로).
            transition: offset === 0 && !reduced ? 'transform 0.2s, opacity 0.2s' : 'none',
          }}
        >
          {/* 당긴 만큼 돌려 임계까지 얼마나 남았는지 보여 줍니다. */}
          <span ref={icon} style={{ display: 'flex', transform: reduced || busy ? undefined : `rotate(${offset * 4}deg)` }}>
            <Icon name="refresh" size={24} color={theme.colors.text} />
          </span>
        </div>,
        document.body,
      )}
    </>
  );
}
