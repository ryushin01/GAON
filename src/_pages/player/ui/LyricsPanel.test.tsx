import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { usePlayerStore } from '@/features/player';

import { activeLyricIndex } from '@/entities/music';
import { usePlayerView } from '../model/playerView';
import { LyricsPanel } from './LyricsPanel';

const mockSeek = jest.fn();
jest.mock('@/features/player', () => {
  const { create } = jest.requireActual('zustand');
  return { usePlayerStore: create(() => ({ currentTime: 0 })), seekTo: (seconds: number) => mockSeek(seconds) };
});

const lines = [{ t: 2, text: '첫 줄' }, { t: 5, text: '둘째 줄' }, { t: 7, text: '' }, { t: 9, text: '셋째 줄' }];
const playTo = (currentTime: number) => act(async () => usePlayerStore.setState({ currentTime }));
const current = () => screen.getAllByRole('button').filter((line) => line.props['aria-current']).map((line) => line);

beforeEach(() => {
  mockSeek.mockClear();
  usePlayerStore.setState({ currentTime: 0 });
});

describe('activeLyricIndex', () => {
  it('재생 위치에 맞는 줄을 찾습니다', () => {
    expect(activeLyricIndex(lines, 0)).toBe(-1);
    expect(activeLyricIndex(lines, 5)).toBe(1);
    expect(activeLyricIndex(lines, 100)).toBe(3);
  });
  it('시간 정보가 없는 가사는 강조하지 않습니다', () => {
    expect(activeLyricIndex([{ t: -1, text: '가사' }], 10)).toBe(-1);
  });
});

describe('LyricsPanel', () => {
  it('지금 부르는 줄만 현재 줄로 알리고, 간주에는 아무 줄도 강조하지 않습니다', async () => {
    await render(<LyricsPanel lines={lines} />);
    expect(current()).toHaveLength(0);
    await playTo(5.5);
    expect(screen.getByRole('button', { name: '둘째 줄' }).props['aria-current']).toBe(true);
    expect(current()).toHaveLength(1);
    await playTo(7.2);
    expect(current()).toHaveLength(0);
  });

  it('줄을 누르면 그 자리로 가고, 바뀔 때마다 읽는 영역(aria-live·status)은 두지 않습니다', async () => {
    await render(<LyricsPanel lines={lines} />);
    await fireEvent.press(screen.getByRole('button', { name: '셋째 줄' }));
    expect(mockSeek).toHaveBeenCalledWith(9);
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('글자 크기를 작게·보통·크게로 바꾸고, 바꾼 크기가 남습니다', async () => {
    await render(<LyricsPanel lines={lines} />);
    await fireEvent.press(screen.getByRole('button', { name: /글자 보통/ }));
    expect(screen.getByRole('button', { name: /글자 크게/ })).toBeTruthy();
    expect(usePlayerView.getState().lyricSize).toBe('large');
    await fireEvent.press(screen.getByRole('button', { name: /글자 크게/ }));
    expect(screen.getByRole('button', { name: /글자 작게/ })).toBeTruthy();
    usePlayerView.setState({ lyricSize: 'normal' });
  });

  it('시각이 없는 가사는 누를 수 없고 「가사 맞추기」가, 있으면 「가사 시각 고치기」가 나옵니다. 카탈로그 곡에는 단추가 없습니다', async () => {
    const onSync = jest.fn();
    const { rerender } = await render(<LyricsPanel lines={[{ t: -1, text: '모르는 줄' }]} onSync={onSync} />);
    expect(screen.getByText('모르는 줄')).toBeTruthy();
    expect(screen.queryByRole('button', { name: '모르는 줄' })).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: '가사 맞추기' }));
    expect(onSync).toHaveBeenCalledTimes(1);
    await rerender(<LyricsPanel lines={lines} onSync={onSync} />);
    expect(screen.getByRole('button', { name: '가사 시각 고치기' })).toBeTruthy();
    await rerender(<LyricsPanel lines={lines} />);
    expect(screen.queryByRole('button', { name: /^가사/ })).toBeNull();
  });
});
