import { useLibraryStore } from '@/entities/library';
import type { Track } from '@/entities/music';

import { updateTrackInfo } from './engine';
import { usePlayerStore } from './playerStore';
import { startQueueArt } from './queueArt';

jest.mock('./engine', () => ({ updateTrackInfo: jest.fn() }));

const track = (id: string, artUri?: string) => ({ id, title: id, artUri }) as Track;
let stop: () => void = () => undefined;

beforeEach(() => {
  jest.clearAllMocks();
  useLibraryStore.setState({ localArt: {}, folderTracks: [] });
});
afterEach(() => stop());

describe('다시 켠 앱의 재생 목록 그림', () => {
  it('음악 폴더와 내 FLAC의 그림을 읽는 대로 목록의 같은 곡에 붙입니다', () => {
    usePlayerStore.setState({ queue: [track('folder'), track('mine'), track('web', 'https://example.com/a.jpg')], index: 0 });
    stop = startQueueArt();
    expect(updateTrackInfo).not.toHaveBeenCalled();
    useLibraryStore.setState({ folderTracks: [track('folder', 'gaon-app://app/__folder/art/folder')] });
    expect(updateTrackInfo).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'folder', artUri: 'gaon-app://app/__folder/art/folder' }));
    useLibraryStore.setState({ localArt: { mine: 'blob:mine', web: 'blob:web' } });
    expect(updateTrackInfo).toHaveBeenCalledWith(expect.objectContaining({ id: 'mine', artUri: 'blob:mine' }));
    // 인터넷 주소가 있는 곡은 바꾸지 않습니다.
    expect(updateTrackInfo).not.toHaveBeenCalledWith(expect.objectContaining({ id: 'web' }));
  });

  it('그림이 이미 같거나 그림이 없는 곡은 건드리지 않습니다', () => {
    usePlayerStore.setState({ queue: [track('folder', 'gaon-app://x'), track('none')], index: 0 });
    useLibraryStore.setState({ folderTracks: [track('folder', 'gaon-app://x'), track('none')] });
    stop = startQueueArt();
    expect(updateTrackInfo).not.toHaveBeenCalled();
  });
});
