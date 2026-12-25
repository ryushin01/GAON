import { usePlayerStore } from './playerStore';
import { currentPosition } from './position';

const at = (ms: number) => jest.spyOn(Date, 'now').mockReturnValue(ms);
afterEach(() => jest.restoreAllMocks());

describe('currentPosition', () => {
  it('재생 중이면 마지막 위치에 흐른 시간을 더하되, 소식이 끊기면 0.5초까지만 앞서 갑니다', () => {
    at(1000);
    usePlayerStore.setState({ playing: true, buffering: false, currentTime: 10, duration: 100 });
    at(1180);
    expect(currentPosition()).toBeCloseTo(10.18);
    at(9000);
    expect(currentPosition()).toBeCloseTo(10.5);
  });
  it('멈췄거나 받는 중이면 그대로이고, 곡 길이를 넘지 않습니다', () => {
    at(1000);
    usePlayerStore.setState({ playing: false, buffering: false, currentTime: 20, duration: 100 });
    at(1400);
    expect(currentPosition()).toBe(20);
    usePlayerStore.setState({ playing: true, currentTime: 99.9 });
    at(1800);
    expect(currentPosition()).toBe(100);
    usePlayerStore.setState({ buffering: true });
    expect(currentPosition()).toBe(99.9);
  });
});
