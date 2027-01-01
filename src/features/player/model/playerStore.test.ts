// 앞선 판이 기기에 저장한 재생 목록과 설정이 새 판에서도 그대로 남는지 고정합니다.

import type { Track } from '@/entities/music';

import { usePlayerStore } from './playerStore';

jest.mock('expo-audio', () => ({}));

const track = (id: string): Track => ({
  id, source: 'local', title: id, artists: ['가수'], featuring: [], albumTitle: '앨범', lyricists: [], composers: [], arrangers: [],
  durationSec: 30, format: { sampleRate: 96000, bitDepth: 24, channels: 2 }, uri: '', lyrics: [],
});

/** 1.18.1이 `gaon-player`에 저장한 모양입니다(버전 2). */
const saved = { repeat: 'all', shuffle: true, volume: 40, muted: true, exclusive: true, queue: [track('a'), track('b')], index: 1 };

describe('저장된 재생 상태', () => {
  const { merge, partialize, version } = usePlayerStore.persist.getOptions();

  it('1.18.1에서 저장한 목록·곡·반복·셔플·음량·출력 설정이 그대로이고, 새 설정은 꺼진 채로 시작합니다', () => {
    const merged = merge?.(saved, usePlayerStore.getState());
    expect(merged).toMatchObject({ ...saved, duration: 30, showRemaining: false });
    // 버전이 바뀌면 옮기는 코드가 함께 있어야 하므로 여기서 알아챕니다.
    expect(version).toBe(2);
  });

  it('남은 시간 보기를 저장하고 다시 읽습니다', () => {
    const stored = partialize?.({ ...usePlayerStore.getState(), ...saved, repeat: 'all', showRemaining: true });
    expect(merge?.(stored, usePlayerStore.getState())).toMatchObject({ showRemaining: true, volume: 40, index: 1 });
  });
});
