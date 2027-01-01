import { queueSummary } from './queueSummary';

const of = (...seconds: number[]) => queueSummary(seconds.map((durationSec) => ({ durationSec })));

describe('queueSummary', () => {
  it('곡 수와 전체 시간을 알려 줍니다', () => {
    expect(of(9)).toBe('1곡 · 1분');
    expect(of(200, 220)).toBe('2곡 · 7분');
    expect(of(3600, 3120)).toBe('2곡 · 1시간 52분');
    expect(of(3600)).toBe('1곡 · 1시간');
  });
  it('길이를 모르는 곡은 시간에서 뺍니다', () => {
    expect(of(Number.NaN, 60)).toBe('2곡 · 1분');
  });
});
