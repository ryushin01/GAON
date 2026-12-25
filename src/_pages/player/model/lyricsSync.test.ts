import { nudgeLine, restartSync, stampLine, startSync, undoLine } from './lyricsSync';

const plain = [{ t: -1, text: '하나' }, { t: -1, text: '둘' }, { t: -1, text: '셋' }];
const times = (state: { lines: { t: number }[] }) => state.lines.map((line) => line.t);

describe('가사 맞추기', () => {
  it('누를 때마다 다음 줄에 시각을 적고, 끝까지 적으면 더 적지 않습니다', () => {
    let state = startSync(plain);
    for (const time of [1.2344, 3, 5.5, 9]) state = stampLine(state, time);
    expect(times(state)).toEqual([1.234, 3, 5.5]);
    expect(state.next).toBe(3);
  });
  it('한 줄 되돌리면 그 줄의 시각을 지우고 다시 적게 합니다', () => {
    const state = undoLine(stampLine(stampLine(startSync(plain), 1), 3));
    expect(times(state)).toEqual([1, -1, -1]);
    expect(state.next).toBe(1);
    expect(undoLine(startSync(plain)).next).toBe(0);
  });
  it('이미 맞춘 가사의 가운데부터 다시 적으면, 앞서게 된 뒤쪽 시각만 지웁니다', () => {
    const timed = [{ t: 1, text: '하나' }, { t: 2, text: '둘' }, { t: 3, text: '셋' }, { t: 9, text: '넷' }];
    expect(startSync(timed).next).toBe(0);
    expect(times(stampLine({ lines: timed, next: 1 }, 4))).toEqual([1, 4, -1, 9]);
    // 뒤로 감은 뒤 누르면 앞줄보다 이를 수 없습니다.
    expect(times(stampLine({ lines: timed, next: 2 }, 0.5))).toEqual([1, 2, 2, 9]);
  });
  it('0.1초씩 옮기되 앞뒤 줄을 넘지 않고, 시각이 없는 줄은 옮기지 않습니다', () => {
    const state = { lines: [{ t: 1, text: '하나' }, { t: 1.2, text: '둘' }, { t: -1, text: '셋' }], next: 2 };
    expect(times(nudgeLine(state, 0, 0.1))).toEqual([1.1, 1.2, -1]);
    expect(times(nudgeLine(nudgeLine(nudgeLine(state, 0, 0.1), 0, 0.1), 0, 0.1))).toEqual([1.2, 1.2, -1]);
    expect(times(nudgeLine(state, 0, -5))).toEqual([0, 1.2, -1]);
    expect(nudgeLine(state, 2, 0.1)).toEqual(state);
  });
  it('처음부터 다시 하면 모든 시각을 지웁니다', () => {
    expect(restartSync(stampLine(startSync(plain), 1))).toEqual({ lines: plain, next: 0 });
  });
});
