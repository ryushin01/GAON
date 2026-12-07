import type { Track } from '@/entities/music';

import { togglePlay, usePlayerStore } from '@/features/player';

import { cancelSleepTimer, sleepAfterCurrentTrack, startSleepTimer, useSleepTimer } from './sleepTimer';

// 재생 엔진은 실제 재생기를 만들므로, 스토어만 진짜를 쓰고 조작 함수는 가짜로 바꿉니다.
jest.mock('@/features/player', () => ({
  ...jest.requireActual('@/features/player/model/playerStore'),
  togglePlay: jest.fn(),
  seekTo: jest.fn(),
}));

const track = (id: string): Track => ({
  id, source: 'stream', title: id, artists: ['유신'], featuring: [], albumTitle: '앨범', lyricists: [], composers: [], arrangers: [],
  durationSec: 100, format: { sampleRate: 96000, bitDepth: 24, channels: 2 }, uri: `https://m/${id}.flac`, lyrics: [],
});

describe('잠들기 타이머', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.mocked(togglePlay).mockClear();
    usePlayerStore.setState({ queue: [track('a'), track('b')], index: 0, playing: true, currentTime: 10, duration: 100 });
  });
  afterEach(() => {
    cancelSleepTimer();
    jest.useRealTimers();
  });

  it('정한 시간이 지나면 멈추고 타이머를 끕니다', () => {
    startSleepTimer(15, 0);
    expect(useSleepTimer.getState().endsAt).toBe(15 * 60_000);
    jest.advanceTimersByTime(15 * 60_000 - 1);
    expect(togglePlay).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(togglePlay).toHaveBeenCalledTimes(1);
    expect(useSleepTimer.getState().endsAt).toBeNull();
  });

  it('끄면 시간이 지나도 멈추지 않고, 이미 멈춰 있으면 다시 재생하지 않습니다', () => {
    startSleepTimer(15, 0);
    cancelSleepTimer();
    jest.advanceTimersByTime(20 * 60_000);
    expect(togglePlay).not.toHaveBeenCalled();
    usePlayerStore.setState({ playing: false });
    startSleepTimer(1, 0);
    jest.advanceTimersByTime(60_000);
    expect(togglePlay).not.toHaveBeenCalled();
  });

  it('"이 곡이 끝나면"은 곡 끝에 닿거나 다음 곡으로 넘어가면 멈춥니다', () => {
    sleepAfterCurrentTrack();
    expect(useSleepTimer.getState().untilTrackId).toBe('a');
    usePlayerStore.setState({ currentTime: 50 });
    expect(togglePlay).not.toHaveBeenCalled();
    usePlayerStore.setState({ currentTime: 99.8 });
    expect(togglePlay).toHaveBeenCalledTimes(1);
    expect(useSleepTimer.getState().untilTrackId).toBeNull();

    sleepAfterCurrentTrack();
    usePlayerStore.setState({ index: 1, currentTime: 0 });
    expect(togglePlay).toHaveBeenCalledTimes(2);
  });
});
