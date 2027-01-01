import { Platform } from 'react-native';

import type { Track } from '@/entities/music';
import { useLibraryStore } from '@/entities/library';

import { addToQueue, cycleRepeat, emptyQueue, moveInQueue, next, pause, play, playNext, playTracks, previous, removeFromQueue, removeManyFromQueue, setExclusiveOutput, setVolume, skipToIndex, toggleMute, togglePlay, toggleShuffle } from './engine';
import { usePlayerStore } from './playerStore';

const mockList = {
  playing: false,
  volume: 1,
  loop: 'none',
  trackCount: 0,
  items: [] as string[],
  addListener: jest.fn(),
  clear: jest.fn(() => { mockList.items = []; mockList.trackCount = 0; }),
  add: jest.fn(({ uri }: { uri: string }) => { mockList.items.push(uri); mockList.trackCount += 1; }),
  insert: jest.fn(({ uri }: { uri: string }, i: number) => { mockList.items.splice(i, 0, uri); mockList.trackCount += 1; }),
  remove: jest.fn((i: number) => { mockList.items.splice(i, 1); mockList.trackCount -= 1; }),
  skipTo: jest.fn(),
  play: jest.fn(),
  pause: jest.fn(),
  next: jest.fn(),
  previous: jest.fn(),
  seekTo: jest.fn(async () => {}),
  setActiveForLockScreen: jest.fn(),
  updateLockScreenMetadata: jest.fn(),
  clearLockScreenControls: jest.fn(),
};

jest.mock('expo-audio', () => ({
  createAudioPlaylist: () => mockList,
  setAudioModeAsync: jest.fn(async () => {}),
}));
jest.mock('expo-file-system', () => ({ Directory: jest.fn(), File: jest.fn(), Paths: {} }));

const track = (id: string): Track => ({
  id, source: 'stream', title: id, artists: ['유신'], featuring: [], albumTitle: '앨범', lyricists: [], composers: [], arrangers: [],
  durationSec: 30, format: { sampleRate: 96000, bitDepth: 24, channels: 2 }, uri: `https://m/${id}.flac`, lyrics: [],
});
const tracks = ['a', 'b', 'c', 'd'].map(track);

beforeEach(() => {
  jest.clearAllMocks();
  mockList.items = [];
  mockList.trackCount = 0;
  usePlayerStore.setState({ queue: [], index: 0, repeat: 'off', shuffle: false, currentTime: 0 });
  useLibraryStore.setState({ recentIds: [] });
});

describe('player engine', () => {
  it('고른 곡부터 재생하고 잠금 화면에 곡 정보를 보냅니다', async () => {
    await playTracks(tracks, 'c');
    expect(mockList.items).toHaveLength(4);
    expect(mockList.skipTo).toHaveBeenCalledWith(2);
    expect(mockList.play).toHaveBeenCalled();
    expect(usePlayerStore.getState().index).toBe(2);
    expect(useLibraryStore.getState().recentIds).toEqual(['c']);
    expect(mockList.setActiveForLockScreen.mock.calls.at(-1) ?? mockList.updateLockScreenMetadata.mock.calls.at(-1)).toBeTruthy();
  });

  it('음량은 재생기에 바로 반영되고, 음소거를 풀면 전의 크기로 돌아옵니다', async () => {
    await playTracks(tracks, 'a');
    setVolume(50);
    expect(mockList.volume).toBeCloseTo(0.25);
    toggleMute();
    expect(mockList.volume).toBe(0);
    expect(usePlayerStore.getState()).toMatchObject({ volume: 50, muted: true });
    toggleMute();
    expect(mockList.volume).toBeCloseTo(0.25);
    // 음소거한 채 소리를 키우면 풀리고, 범위를 벗어난 값은 잘립니다.
    toggleMute();
    setVolume(140);
    expect(mockList.volume).toBe(1);
    expect(usePlayerStore.getState()).toMatchObject({ volume: 100, muted: false });
    // 0에서 음소거를 풀면 들리는 크기로 올립니다.
    setVolume(-5);
    expect(mockList.volume).toBe(0);
    toggleMute();
    expect(usePlayerStore.getState().volume).toBe(50);
    setVolume(100);
  });

  it('3초가 지나면 이전 버튼은 곡의 처음으로 돌아갑니다', async () => {
    await playTracks(tracks, 'b');
    usePlayerStore.setState({ currentTime: 10 });
    previous();
    expect(mockList.seekTo).toHaveBeenCalledWith(0);
    expect(mockList.previous).not.toHaveBeenCalled();
    usePlayerStore.setState({ currentTime: 1 });
    previous();
    expect(mockList.previous).toHaveBeenCalled();
  });

  it('반복이 꺼져 있으면 마지막 곡에서 다음으로 넘어가지 않습니다', async () => {
    await playTracks(tracks, 'd');
    next();
    expect(mockList.next).not.toHaveBeenCalled();
    cycleRepeat();
    expect(mockList.loop).toBe('all');
    next();
    expect(mockList.skipTo).toHaveBeenLastCalledWith(0);
  });

  it('셔플을 켜도 듣는 곡은 맨 앞에 남고, 끄면 원래 순서로 돌아옵니다', async () => {
    await playTracks(tracks, 'c');
    await toggleShuffle();
    let state = usePlayerStore.getState();
    expect(state.index).toBe(0);
    expect(state.queue[0].id).toBe('c');
    expect(mockList.items[0]).toContain('c.flac');
    await toggleShuffle();
    state = usePlayerStore.getState();
    expect(state.queue.map((t) => t.id)).toEqual(['a', 'b', 'c', 'd']);
    expect(mockList.items.map((u) => u.slice(-6, -5))).toEqual(['a', 'b', 'c', 'd']);
    expect(state.index).toBe(2);
  });

  it('큐에 이미 있는 곡은 다시 넣지 않고, 앞쪽 곡을 지우면 현재 위치를 맞춥니다', async () => {
    await playTracks(tracks.slice(0, 3), 'c');
    await addToQueue([tracks[0], tracks[3]]);
    expect(usePlayerStore.getState().queue.map((t) => t.id)).toEqual(['a', 'b', 'c', 'd']);
    await removeFromQueue('a');
    expect(usePlayerStore.getState().index).toBe(1);
    expect(usePlayerStore.getState().queue[1].id).toBe('c');
  });
});

describe('바로 다음에 재생', () => {
  const ids = () => usePlayerStore.getState().queue.map((t) => t.id);

  it('큐에 없는 곡을 지금 듣는 곡 바로 뒤에 끼워 넣고, 듣는 곡은 그대로입니다', async () => {
    await playTracks(tracks.slice(0, 3), 'b');
    await playNext(track('x'));
    expect(ids()).toEqual(['a', 'b', 'x', 'c']);
    expect(usePlayerStore.getState().index).toBe(1);
    // 재생기의 순서도 같습니다(지금 곡은 빼지 않아 끊기지 않음).
    expect(mockList.items).toEqual(['a', 'b', 'x', 'c'].map((id) => `https://m/${id}.flac`));
    expect(mockList.clear).toHaveBeenCalledTimes(1);
  });

  it('이미 큐에 있는 곡은 겹쳐 넣지 않고 다음 자리로 옮깁니다(앞에 있던 곡이면 위치를 맞춤)', async () => {
    await playTracks(tracks, 'c');
    await playNext(tracks[0]);
    expect(ids()).toEqual(['b', 'c', 'a', 'd']);
    expect(usePlayerStore.getState().index).toBe(1);
    // 지금 듣는 곡을 고르면 아무것도 바꾸지 않습니다.
    await playNext(tracks[2]);
    expect(ids()).toEqual(['b', 'c', 'a', 'd']);
  });

  it('큐가 비어 있으면 바로 재생합니다', async () => {
    await playNext(tracks[1]);
    expect(ids()).toEqual(['b']);
    expect(mockList.play).toHaveBeenCalled();
  });

  it('셔플 중에 끼워 넣은 곡은 셔플을 꺼도 듣던 곡 다음에 남습니다', async () => {
    await playTracks(tracks.slice(0, 3), 'b');
    await toggleShuffle();
    await playNext(track('x'));
    expect(ids().slice(0, 2)).toEqual(['b', 'x']);
    await toggleShuffle();
    expect(ids()).toEqual(['a', 'b', 'x', 'c']);
  });
});

describe('player engine 경쟁과 복원', () => {
  it('곡 주소를 구하는 사이에 다른 곡을 고르면 마지막에 고른 곡만 재생합니다', async () => {
    // 두 요청 모두 오디오 모드와 곡 주소를 기다리는 동안 겹칩니다.
    await Promise.all([playTracks(tracks, 'a'), playTracks(tracks, 'c')]);
    expect(usePlayerStore.getState().index).toBe(2);
    expect(mockList.clear).toHaveBeenCalledTimes(1);
  });

  it('곡을 올리는 사이에 셔플을 켜도 새로 고른 곡을 재생하고, 올린 뒤 섞습니다', async () => {
    await playTracks(tracks, 'a');
    jest.clearAllMocks();
    const picking = playTracks(tracks.slice(1), 'c');
    await toggleShuffle();
    await picking;
    await new Promise((resolve) => setTimeout(resolve, 0));
    const state = usePlayerStore.getState();
    expect(state.shuffle).toBe(true);
    expect(state.queue[state.index].id).toBe('c');
    expect(state.queue[0].id).toBe('c');
    expect(state.queue.map((t) => t.id).sort()).toEqual(['b', 'c', 'd']);
    expect(mockList.play).toHaveBeenCalled();
    expect(mockList.items).toHaveLength(3);
  });
});

describe('복원한 큐', () => {
  beforeEach(() => {
    // 재생기를 버려 앱을 막 켠 상태로 만듭니다.
    setExclusiveOutput(true);
    setExclusiveOutput(false);
    jest.clearAllMocks();
    usePlayerStore.setState({ queue: tracks, index: 1, shuffle: false });
  });

  it('재생기 없이 곡을 옮기고, 목록에서 고르면 그 곡부터 재생합니다', async () => {
    next();
    expect(usePlayerStore.getState().index).toBe(2);
    expect(mockList.next).not.toHaveBeenCalled();
    skipToIndex(3);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(mockList.items).toHaveLength(4);
    expect(mockList.skipTo).toHaveBeenCalledWith(3);
    expect(mockList.play).toHaveBeenCalled();
  });

  it('곡을 더하거나 빼도 큐를 새로 만들지 않습니다', async () => {
    await addToQueue([track('e')]);
    await removeFromQueue('a');
    expect(usePlayerStore.getState().queue.map((t) => t.id)).toEqual(['b', 'c', 'd', 'e']);
    expect(usePlayerStore.getState().index).toBe(0);
    expect(mockList.clear).not.toHaveBeenCalled();
  });

  it('셔플을 켰다 끄면 복원한 큐의 원래 순서로 돌아옵니다', async () => {
    await toggleShuffle();
    expect(usePlayerStore.getState().queue[0].id).toBe('b');
    await toggleShuffle();
    expect(usePlayerStore.getState().queue.map((t) => t.id)).toEqual(['a', 'b', 'c', 'd']);
    expect(usePlayerStore.getState().index).toBe(1);
  });

  it('재생 목록에서 곡을 위·아래로 옮겨도 듣는 곡은 그대로이고, 셔플을 켰다 꺼도 옮긴 순서로 돌아옵니다', async () => {
    await moveInQueue('c', 1);
    expect(usePlayerStore.getState().queue.map((t) => t.id)).toEqual(['a', 'b', 'd', 'c']);
    expect(usePlayerStore.getState().index).toBe(1);
    // 맨 위의 곡을 위로, 없는 곡을 옮기라는 요청은 아무것도 바꾸지 않습니다.
    await moveInQueue('a', -1);
    await moveInQueue('없는 곡', 1);
    expect(usePlayerStore.getState().queue.map((t) => t.id)).toEqual(['a', 'b', 'd', 'c']);
    // 듣는 곡을 옮기면 위치(index)가 따라갑니다.
    await moveInQueue('b', -1);
    expect(usePlayerStore.getState().queue.map((t) => t.id)).toEqual(['b', 'a', 'd', 'c']);
    expect(usePlayerStore.getState().index).toBe(0);
    await toggleShuffle();
    await toggleShuffle();
    expect(usePlayerStore.getState().queue.map((t) => t.id)).toEqual(['b', 'a', 'd', 'c']);
    expect(mockList.clear).not.toHaveBeenCalled();
  });

  it('재생기에 올리는 사이에 더한 곡도 재생 목록에 들어갑니다', async () => {
    togglePlay();
    await addToQueue([track('e')]);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(usePlayerStore.getState().queue.map((t) => t.id)).toEqual(['a', 'b', 'c', 'd', 'e']);
    expect(mockList.items).toHaveLength(5);
    expect(mockList.play).toHaveBeenCalled();
  });
});

describe('재생 오류와 멈춤', () => {
  const statusListener = () =>
    mockList.addListener.mock.calls.find(([name]) => name === 'playlistStatusUpdate')?.[1] as (status: object) => void;

  beforeEach(() => {
    setExclusiveOutput(true);
    setExclusiveOutput(false);
    jest.clearAllMocks();
    usePlayerStore.setState({ error: null, shuffle: false });
  });

  it('앞 곡이 계속 재생돼도 새로 고른 곡의 오류는 남고, 다시 재생을 누르면 지웁니다', async () => {
    await playTracks(tracks, 'a');
    usePlayerStore.setState({ error: '저장된 파일을 찾을 수 없습니다.' });
    statusListener()({ playing: true, isBuffering: false, currentTime: 3, duration: 30 });
    expect(usePlayerStore.getState().error).toBe('저장된 파일을 찾을 수 없습니다.');
    mockList.playing = false;
    togglePlay();
    expect(usePlayerStore.getState().error).toBeNull();
  });

  it('웹에서 곡 파일을 받지 못하면(인터넷 끊김) 멈춘 채로 두지 않고 오류를 알립니다', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    await playTracks(tracks, 'a');
    // 재생을 누른 뒤 받는 중에는 오류가 아닙니다.
    statusListener()({ playing: true, isBuffering: true, isLoaded: false, currentTime: 0, duration: 30 });
    expect(usePlayerStore.getState().error).toBeNull();
    // 브라우저가 파일을 받지 못하면 재생도, 받기도, 불러오기도 아닌 상태가 됩니다.
    statusListener()({ playing: false, isBuffering: false, isLoaded: false, currentTime: 0, duration: 30 });
    expect(usePlayerStore.getState().error).toBe('곡을 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.');
  });

  it('불러오기 전에 사용자가 멈추면 오류로 알리지 않습니다', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    await playTracks(tracks, 'a');
    mockList.playing = true;
    togglePlay();
    statusListener()({ playing: false, isBuffering: false, isLoaded: false, currentTime: 0, duration: 30 });
    expect(usePlayerStore.getState().error).toBeNull();
  });

  it('곡을 더하는 사이에 재생을 멈추면 더하지도, 다시 재생하지도 않습니다', async () => {
    await playTracks([tracks[0]]);
    jest.clearAllMocks();
    const adding = addToQueue([tracks[1]]);
    // 출력 방식을 바꾸면 재생을 바로 멈춥니다.
    setExclusiveOutput(true);
    await adding;
    expect(usePlayerStore.getState().queue).toEqual([]);
    expect(mockList.play).not.toHaveBeenCalled();
    setExclusiveOutput(false);
  });

  it('더하기와 빼기는 누른 순서대로 적용합니다', async () => {
    await playTracks([tracks[0]]);
    const adding = addToQueue([tracks[1]]);
    const removing = removeFromQueue('a');
    await Promise.all([adding, removing]);
    expect(usePlayerStore.getState().queue.map((t) => t.id)).toEqual(['b']);
  });

  it('새 큐가 올라오기 전에 옛 큐에서 고른 곡 빼기는 새 큐에 적용하지 않습니다', async () => {
    await playTracks(tracks.slice(0, 2));
    const picking = playTracks(tracks, 'c');
    const removing = removeFromQueue('a');
    await Promise.all([picking, removing]);
    // 빼기를 누른 때는 새 큐(a~d)가 아직 올라오기 전이었지만, 빼기는 새 큐가 올라온 뒤 차례가 와서 버립니다.
    expect(usePlayerStore.getState().queue.map((t) => t.id)).toEqual(['a', 'b', 'c', 'd']);
  });
});

describe('켜기·멈추기를 따로 부르기(밖에서 온 요청)', () => {
  it('재생 중에 또 재생을 부르면 멈추지 않고 그대로 두고, 멈춘 뒤 또 멈춰도 다시 재생하지 않습니다', async () => {
    await playTracks(tracks, 'a');
    mockList.playing = true;
    mockList.play.mockClear();
    play();
    expect(mockList.play).not.toHaveBeenCalled();
    expect(mockList.pause).not.toHaveBeenCalled();
    pause();
    expect(mockList.pause).toHaveBeenCalledTimes(1);
    mockList.playing = false;
    pause();
    expect(mockList.pause).toHaveBeenCalledTimes(1);
    expect(mockList.play).not.toHaveBeenCalled();
    play();
    expect(mockList.play).toHaveBeenCalledTimes(1);
  });
});

describe('여러 곡 빼기와 비우기', () => {
  it('고른 곡을 모두 빼고, 지금 듣는 곡은 그대로 둡니다', async () => {
    await playTracks(tracks, 'b');
    await removeManyFromQueue(['a', 'd']);
    expect(usePlayerStore.getState().queue.map((t) => t.id)).toEqual(['b', 'c']);
    expect(usePlayerStore.getState().index).toBe(0);
    expect(mockList.items).toEqual(['https://m/b.flac', 'https://m/c.flac']);
  });

  it('모두 빼거나 비우면 재생을 멈추고 목록이 빕니다', async () => {
    await playTracks(tracks);
    await removeManyFromQueue(tracks.map((t) => t.id));
    expect(usePlayerStore.getState().queue).toEqual([]);
    await playTracks(tracks);
    emptyQueue();
    expect(usePlayerStore.getState()).toMatchObject({ queue: [], index: 0, playing: false });
    expect(mockList.items).toEqual([]);
  });
});
