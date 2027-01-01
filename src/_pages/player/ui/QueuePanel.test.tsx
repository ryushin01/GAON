import { act, fireEvent, render, screen } from '@testing-library/react-native';

import type { Track } from '@/entities/music';
import { usePlayerStore } from '@/features/player';

import { QueuePanel } from './QueuePanel';

const mockRemove = jest.fn();
const mockEmpty = jest.fn();
const mockSkip = jest.fn();
jest.mock('@/features/player', () => {
  const { create } = jest.requireActual('zustand');
  return {
    usePlayerStore: create(() => ({ queue: [], index: 0 })),
    removeManyFromQueue: (ids: string[]) => mockRemove(ids),
    emptyQueue: () => mockEmpty(),
    skipToIndex: (at: number) => mockSkip(at),
  };
});
jest.mock('@/widgets/track-list', () => ({ AddToPlaylistDialog: () => null }));

const track = (id: string, title: string): Track => ({
  id, source: 'stream', title, artists: ['유신'], featuring: [], albumTitle: '앨범', lyricists: [], composers: [], arrangers: [],
  durationSec: 65, format: { sampleRate: 96000, bitDepth: 24, channels: 2 }, uri: '', lyrics: [],
});

beforeEach(async () => {
  jest.clearAllMocks();
  await act(async () => usePlayerStore.setState({ queue: [track('a', '새벽'), track('b', '아침'), track('c', '저녁')], index: 0 }));
});

describe('QueuePanel', () => {
  it('곡 수·전체 시간과 곡마다의 길이를 보여 주고, 누르면 그 곡으로 갑니다', async () => {
    await render(<QueuePanel />);
    expect(screen.getByText('3곡 · 4분')).toBeTruthy();
    expect(screen.getAllByText('1:05')).toHaveLength(3);
    await fireEvent.press(screen.getByText('아침'));
    expect(mockSkip).toHaveBeenCalledWith(1);
  });

  it('여러 곡을 골라 한 번에 뺍니다. 고르는 중에는 눌러도 곡을 건너뛰지 않습니다', async () => {
    await render(<QueuePanel />);
    await fireEvent.press(screen.getByRole('button', { name: '고르기' }));
    await fireEvent.press(screen.getByText('아침'));
    await fireEvent.press(screen.getByText('저녁'));
    expect(screen.getByText('2곡 선택')).toBeTruthy();
    expect(mockSkip).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('button', { name: '빼기' }));
    expect(mockRemove).toHaveBeenCalledWith(['b', 'c']);
  });

  it('비우기는 한 번 더 묻고 나서 비웁니다', async () => {
    await render(<QueuePanel />);
    await fireEvent.press(screen.getByRole('button', { name: '비우기' }));
    expect(mockEmpty).not.toHaveBeenCalled();
    const buttons = screen.getAllByRole('button', { name: '비우기' });
    await fireEvent.press(buttons[buttons.length - 1]);
    expect(mockEmpty).toHaveBeenCalledTimes(1);
  });
});
