// 다시 켠 앱의 재생 목록에 앨범 그림을 되살립니다.
// 내 FLAC과 음악 폴더의 그림 주소는 켤 때마다 새로 만들어서 재생 목록과 함께 저장하지 않습니다(playerStore의 partialize).
// 그래서 보관함이 그림을 읽는 대로 목록의 같은 곡에 붙여 줍니다.

import { useLibraryStore } from '@/entities/library';

import { updateTrackInfo } from './engine';
import { usePlayerStore } from './playerStore';

/** 그림이 준비되거나 바뀔 때마다 재생 목록에 맞춥니다. 그만 맞추게 하는 함수를 돌려줍니다. */
export function startQueueArt(): () => void {
  const sync = () => {
    const { localArt, folderTracks } = useLibraryStore.getState();
    const folderArt = new Map(folderTracks.map((track) => [track.id, track.artUri]));
    for (const track of usePlayerStore.getState().queue) {
      // 카탈로그 곡의 인터넷 주소는 저장되므로 그대로 둡니다.
      if (track.artUri?.startsWith('http')) continue;
      const artUri = localArt[track.id] ?? folderArt.get(track.id);
      if (artUri && artUri !== track.artUri) void updateTrackInfo({ ...track, artUri });
    }
  };
  sync();
  const stopLibrary = useLibraryStore.subscribe((state, previous) => {
    if (state.localArt !== previous.localArt || state.folderTracks !== previous.folderTracks) sync();
  });
  // 재생 목록을 보관함보다 늦게 읽어도 붙습니다.
  const stopPlayer = usePlayerStore.persist.onFinishHydration(sync);
  return () => {
    stopLibrary();
    stopPlayer();
  };
}
