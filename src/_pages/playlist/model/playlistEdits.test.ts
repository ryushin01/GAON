import { useLibraryStore } from '@/entities/library';

import { swapPlaylistTracks } from './playlistEdits';

describe('swapPlaylistTracks', () => {
  beforeEach(() => useLibraryStore.setState({ playlists: [] }));

  it('두 곡의 자리를 맞바꾸고 바꾼 시각을 남깁니다', () => {
    const id = useLibraryStore.getState().createPlaylist('출근길', ['a', 'b', 'c']);
    const before = useLibraryStore.getState().playlists[0].updatedAt ?? 0;
    swapPlaylistTracks(id, 'c', 'b');
    const playlist = useLibraryStore.getState().playlists[0];
    expect(playlist.trackIds).toEqual(['a', 'c', 'b']);
    expect(playlist.updatedAt).toBeGreaterThanOrEqual(before);
  });

  it('없는 곡이나 다른 플레이리스트는 그대로 둡니다', () => {
    const id = useLibraryStore.getState().createPlaylist('출근길', ['a', 'b']);
    const before = useLibraryStore.getState().playlists;
    swapPlaylistTracks(id, 'a', '없는 곡');
    swapPlaylistTracks('없는 목록', 'a', 'b');
    expect(useLibraryStore.getState().playlists).toEqual(before);
  });
});
