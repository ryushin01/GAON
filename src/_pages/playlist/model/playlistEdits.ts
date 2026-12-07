// 플레이리스트 화면에서만 쓰는 편집 동작입니다(곡 순서 바꾸기).

import { useLibraryStore } from '@/entities/library';

/**
 * 플레이리스트 안에서 두 곡의 자리를 맞바꿉니다. 화면의 '위로·아래로 옮기기'가 바로 위·아래 곡과 바꿀 때 씁니다.
 * 곡 순서는 이 기기의 것이 앞섭니다(다른 기기와 맞출 때 각 기기가 자기 순서를 지킵니다. features/sync-library의 mergeMembers).
 */
export function swapPlaylistTracks(playlistId: string, a: string, b: string) {
  // setState에 함수를 넘기면 지금 상태(s)를 받아 바뀐 부분만 돌려줄 수 있습니다.
  useLibraryStore.setState((s) => ({
    playlists: s.playlists.map((p) => {
      if (p.id !== playlistId) return p;
      const i = p.trackIds.indexOf(a);
      const j = p.trackIds.indexOf(b);
      // 둘 중 하나라도 이 플레이리스트에 없으면 그대로 둡니다.
      if (i < 0 || j < 0) return p;
      // 원래 배열을 고치지 않게 복사한 뒤, 구조 분해 대입으로 두 자리를 한 번에 맞바꿉니다.
      const trackIds = [...p.trackIds];
      [trackIds[i], trackIds[j]] = [trackIds[j], trackIds[i]];
      // 바꾼 시각을 남겨 동기화가 "이 기기에서 바뀌었다"는 것을 알게 합니다.
      return { ...p, trackIds, updatedAt: Date.now() };
    }),
  }));
}
