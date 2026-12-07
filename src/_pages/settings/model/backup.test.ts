import { useLibraryStore } from '@/entities/library';

import { exportFileName, exportLibrary, importLibrary } from './backup';

const empty = { likedIds: [], likedAt: {}, unlikedAt: {}, recentIds: [], playlists: [], deletedPlaylistAt: {} };

describe('보관함 백업', () => {
  beforeEach(() => useLibraryStore.setState(empty));

  it('내보낸 파일을 다른 기기에서 가져오면 좋아요와 플레이리스트가 합쳐집니다', () => {
    useLibraryStore.getState().toggleLike('a');
    useLibraryStore.getState().createPlaylist('출근길', ['a', 'b']);
    const file = exportLibrary(new Date('2026-12-08T03:00:00Z'));
    expect(exportFileName(new Date('2026-12-08T03:00:00Z'))).toBe('gaon-library-2026-12-08.json');

    // 다른 기기: 좋아요한 곡이 따로 있습니다.
    useLibraryStore.setState(empty);
    useLibraryStore.getState().toggleLike('z');
    expect(importLibrary(file)).toEqual({ ok: true, liked: 2, playlists: 1 });
    const state = useLibraryStore.getState();
    expect([...state.likedIds].sort()).toEqual(['a', 'z']);
    expect(state.playlists[0]).toMatchObject({ name: '출근길', trackIds: ['a', 'b'] });
  });

  it('GAON 보관함이 아닌 파일은 받지 않고 보관함을 그대로 둡니다', () => {
    useLibraryStore.getState().toggleLike('a');
    expect(importLibrary('JSON이 아닌 글')).toEqual({ ok: false, message: expect.stringContaining('파일을 읽지 못했습니다') });
    expect(importLibrary(JSON.stringify({ kind: 'other', library: {} }))).toEqual({ ok: false, message: expect.stringContaining('GAON 보관함 파일이 아닙니다') });
    expect(importLibrary(JSON.stringify({ kind: 'gaon-library', library: { likedIds: 'x' } }))).toMatchObject({ ok: false });
    expect(useLibraryStore.getState().likedIds).toEqual(['a']);
  });
});
