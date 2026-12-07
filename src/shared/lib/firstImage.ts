// "첫 화면에서 가장 중요한 이미지가 도착했다"는 신호를 앱 전체가 나눠 쓰는 작은 모듈입니다.
// 가운데 디스크를 혼자 먼저 받게 하고 나머지 이미지는 그 뒤에 받아, 첫 화면이 빨리 보이게 합니다(LCP 개선).

import { useEffect, useState } from 'react';

// Promise를 바깥에서 끝낼 수 있게 resolve를 꺼내 둡니다. opened는 "이미 열렸는지"를 바로 물어볼 때 씁니다.
let open: (() => void) | null = null;
let opened = false;
// 한 번만 끝나는 Promise입니다. 이미지가 도착하면 기다리던 모든 화면이 한꺼번에 깨어납니다.
const arrived = new Promise<void>((resolve) => {
  open = () => {
    opened = true;
    resolve();
  };
});

/** 가장 중요한 이미지를 다 받았을 때 부릅니다. `?.()`는 값이 있을 때만 호출합니다. */
export function markFirstImage() {
  open?.();
}

/**
 * 그 이미지가 도착했거나 시간 제한이 지나면 true가 됩니다.
 * 홈이 아닌 화면으로 들어오면 그 이미지가 없으므로, 시간 제한이 지나면 문을 엽니다.
 */
export function useFirstImage(timeoutMs: number) {
  // 이미 도착한 뒤에 그려지는 화면은 처음부터 true로 시작해 기다리지 않습니다.
  const [ready, setReady] = useState(opened);
  useEffect(() => {
    // 이미 준비됐으면 타이머를 걸 필요가 없습니다.
    if (ready) return;
    // 화면이 사라진 뒤에 setState를 부르지 않도록 살아 있는지 표시합니다.
    let alive = true;
    const finish = () => {
      if (alive) setReady(true);
    };
    // 둘 중 먼저 오는 쪽(시간 제한, 이미지 도착)이 문을 엽니다. `void`는 "Promise를 일부러 기다리지 않는다"는 표시입니다.
    const timer = setTimeout(finish, timeoutMs);
    void arrived.then(finish);
    // 정리 함수: 화면이 사라지면 타이머를 지워, 쓰지 않는 타이머가 남지 않게 합니다.
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [ready, timeoutMs]);
  return ready;
}
