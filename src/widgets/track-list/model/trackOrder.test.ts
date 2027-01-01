import type { Track } from '@/entities/music';

import { ALL_ARTISTS, arrangeTracks, artistsIn } from './trackOrder';

const track = (id: string, title: string, artists: string[]): Track => ({
  id, source: 'stream', title, artists, featuring: [], albumTitle: '', lyricists: [], composers: [], arrangers: [],
  durationSec: 1, format: { sampleRate: 44100, bitDepth: 16, channels: 2 }, uri: '', lyrics: [],
});
const TRACKS = [track('1', '하늘', ['나']), track('2', '가을', ['가', '나']), track('3', '나무', ['다'])];
const ids = (list: Track[]) => list.map((t) => t.id).join('');
const base = { order: 'default' as const, artist: ALL_ARTISTS, playCounts: {} };

describe('arrangeTracks', () => {
  it('고르지 않으면 받은 순서 그대로입니다', () => expect(ids(arrangeTracks(TRACKS, base))).toBe('123'));
  it('가나다순', () => expect(ids(arrangeTracks(TRACKS, { ...base, order: 'title' }))).toBe('231'));
  it('많이 들은 순: 횟수가 같으면 원래 순서를 지킵니다', () => expect(ids(arrangeTracks(TRACKS, { ...base, order: 'plays', playCounts: { 3: 2 } }))).toBe('312'));
  it('최근 담은 순: 담은 시각이 없는 옛 기록은 뒤에 둡니다', () => expect(ids(arrangeTracks(TRACKS, { ...base, order: 'recent', addedAt: { 2: 5, 3: 9 } }))).toBe('321'));
  it('함께 부른 곡도 그 가수의 곡으로 거릅니다', () => expect(ids(arrangeTracks(TRACKS, { ...base, artist: '나' }))).toBe('12'));
  it('받은 배열은 고치지 않습니다', () => {
    arrangeTracks(TRACKS, { ...base, order: 'title' });
    expect(ids(TRACKS)).toBe('123');
  });
});

it('artistsIn은 가수와 곡 수를 가나다순으로 냅니다', () => {
  expect(artistsIn(TRACKS)).toEqual([{ name: '가', count: 1 }, { name: '나', count: 2 }, { name: '다', count: 1 }]);
});
