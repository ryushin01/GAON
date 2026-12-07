import { matchRange } from './matchRange';

describe('matchRange', () => {
  it('띄어쓰기를 건너뛰고 원래 글에서 맞은 자리를 돌려줍니다', () => {
    expect(matchRange('유리 도시의 밤', '리도')).toEqual({ start: 1, end: 4 });
    expect(matchRange('Glass City', 'CITY')).toEqual({ start: 6, end: 10 });
  });

  it('초성으로 찾아도 맞은 음절의 자리를 돌려주고, 맞지 않으면 null입니다', () => {
    expect(matchRange('빛 (The Light) 유신', 'ㅇㅅ')).toEqual({ start: 14, end: 16 });
    expect(matchRange('유신', '없음')).toBeNull();
    expect(matchRange('유신', ' ')).toBeNull();
  });
});
