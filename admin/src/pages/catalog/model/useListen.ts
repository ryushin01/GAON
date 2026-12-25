// 음원을 들어 보는 훅입니다. 목록과 곡 창이 재생기 하나를 나눠 써서 두 곡이 겹쳐 나지 않습니다.

import { useEffect, useRef, useState } from 'react';

import { announce } from '@admin/shared/ui';

/** playing은 지금 나는 소리의 열쇠(곡 id 등)입니다. toggle은 같은 열쇠면 멈추고, 다르면 그 음원으로 바꿉니다. */
export type Listen = { playing: string | null; toggle: (key: string, load: () => Promise<string>) => Promise<void>; stop: () => void };

export function useListen(): Listen {
  const audio = useRef<HTMLAudioElement | null>(null);
  // 마지막으로 누른 것의 번호입니다. 주소를 구하는 사이에 다른 단추를 누르면 늦게 온 앞의 것은 버립니다.
  const latest = useRef(0);
  const [playing, setPlaying] = useState<string | null>(null);

  const stop = () => {
    latest.current += 1;
    audio.current?.pause();
    setPlaying(null);
  };

  const toggle = async (key: string, load: () => Promise<string>) => {
    const same = playing === key;
    stop();
    if (same) return;
    const turn = latest.current;
    setPlaying(key);
    try {
      const url = await load();
      if (turn !== latest.current) return;
      audio.current ??= new Audio();
      audio.current.onended = () => setPlaying(null);
      audio.current.src = url;
      await audio.current.play();
    } catch {
      // 멈추거나 다른 곡으로 바꿔 끊긴 재생은 오류가 아닙니다.
      if (turn !== latest.current) return;
      setPlaying(null);
      announce('음원을 재생하지 못했습니다. 이 기기에서 파일이 지워졌으면 다시 골라 주세요.', 'alert');
    }
  };

  // 화면을 떠나면 소리를 멈춥니다. 떠난 뒤에 주소가 와도 재생하지 않게 번호도 올립니다.
  useEffect(
    () => () => {
      latest.current += 1;
      audio.current?.pause();
    },
    [],
  );
  return { playing, toggle, stop };
}
