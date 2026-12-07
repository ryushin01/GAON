// 좋아요 버튼입니다.

import { useLibraryStore } from '@/entities/library';
import { IconButton } from '@/shared/ui';

type Props = { trackId: string; title: string; color?: string; size?: number };

export function LikeButton({ trackId, title, color, size = 22 }: Props) {
  // 이 곡을 좋아하는지만 구독합니다. 다른 곡의 좋아요가 바뀌어도 이 버튼은 다시 그리지 않습니다.
  const liked = useLibraryStore((s) => s.likedIds.includes(trackId));
  const toggleLike = useLibraryStore((s) => s.toggleLike);
  return (
    <IconButton
      icon={liked ? 'heart' : 'heart-outline'}
      label={liked ? `${title} 좋아요 취소` : `${title} 좋아요`}
      // 켜고 끄는 버튼임을 알립니다. 이름에도 지금 누르면 무엇이 되는지("좋아요 취소")를 적습니다.
      aria-pressed={liked}
      size={size}
      color={color}
      onPress={() => toggleLike(trackId)}
    />
  );
}
