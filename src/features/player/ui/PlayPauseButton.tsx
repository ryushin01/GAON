// 재생·일시정지 버튼입니다. 미니 플레이어와 플레이어 화면이 함께 씁니다.

import { IconButton } from '@/shared/ui';

import { togglePlay } from '../model/engine';
import { usePlayerStore } from '../model/playerStore';

type Props = { size?: number; color?: string; filled?: boolean };

export function PlayPauseButton({ size = 28, color, filled }: Props) {
  // 재생 중인지만 구독합니다. 아이콘과 이름이 상태에 따라 바뀌어, 화면 낭독기도 지금 상태를 압니다.
  const playing = usePlayerStore((s) => s.playing);
  return (
    <IconButton
      icon={playing ? 'pause' : 'play'}
      label={playing ? '일시정지' : '재생'}
      size={size}
      color={color}
      filled={filled}
      onPress={togglePlay}
    />
  );
}
