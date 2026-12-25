import { decodeCp949 } from './cp949';
import { decodeText, formatLrc, hasTimes, lyricsFromTags, parseLrc } from '.';

// 시험의 가사는 모두 지어낸 글입니다.
describe('parseLrc', () => {
  it('분:초, 백분의 일, 천분의 일 초를 읽고 머리 태그는 넘깁니다', () => {
    expect(parseLrc('[ti:시험 노래]\n[ar:아무개]\n[length:03:10]\n[00:05]첫 줄\r\n[00:12.34] 둘째 줄\n[01:02.567]셋째 줄')).toEqual([
      { t: 5, text: '첫 줄' },
      { t: 12.34, text: '둘째 줄' },
      { t: 62.567, text: '셋째 줄' },
    ]);
  });
  it('한 줄에 시각이 여럿이면 되풀이로 보고 시각순으로 늘어놓습니다', () => {
    expect(parseLrc('[00:10.00][00:30.00]후렴\n[00:20.00]가운데')).toEqual([{ t: 10, text: '후렴' }, { t: 20, text: '가운데' }, { t: 30, text: '후렴' }]);
  });
  it('offset이 양수면 앞당기고 음수면 늦추며, 0초보다 앞으로 가지 않습니다', () => {
    expect(parseLrc('[offset:+500]\n[00:00.20]가\n[00:10.00]나').map((l) => l.t)).toEqual([0, 9.5]);
    expect(parseLrc('[offset: -250]\n[00:10.00]나')[0].t).toBe(10.25);
    expect(parseLrc('[offset:이상함]\n[00:10.00]나')[0].t).toBe(10);
  });
  it('시각만 있는 줄은 간주로 두고, 시각이 없거나 틀린 줄은 버리지 않고 제자리에 글로 둡니다', () => {
    expect(parseLrc('들어가는 말\n[00:20.00]나중 줄\n[00:99.00]틀린 줄\n[00:05.00]먼저 줄\n시각 없는 줄\n\n[00:12.00]')).toEqual([
      { t: -1, text: '들어가는 말' },
      { t: 5, text: '먼저 줄' },
      { t: -1, text: '시각 없는 줄' },
      { t: 12, text: '' },
      { t: 20, text: '나중 줄' },
      { t: -1, text: '[00:99.00]틀린 줄' },
    ]);
  });
  it('시각이 하나도 없으면 모든 줄이 -1이고, 쌍점 없는 대괄호는 가사입니다', () => {
    const lines = parseLrc('[1절]\n첫 줄\n\n둘째 줄');
    expect(lines).toEqual([{ t: -1, text: '[1절]' }, { t: -1, text: '첫 줄' }, { t: -1, text: '둘째 줄' }]);
    expect(hasTimes(lines)).toBe(false);
  });
  it('낱말마다 적힌 시각은 지웁니다', () => {
    expect(parseLrc('[00:01.00]<00:01.00> 하나 <00:01.50> 둘')).toEqual([{ t: 1, text: '하나 둘' }]);
  });
});

describe('formatLrc', () => {
  it('[mm:ss.xx]로 적고, 다시 읽으면 같습니다', () => {
    const lines = [{ t: 5, text: '첫 줄' }, { t: -1, text: '모르는 줄' }, { t: 59.999, text: '넘어가는 줄' }, { t: 75.5, text: '' }];
    expect(formatLrc(lines)).toBe('[00:05.00]첫 줄\n모르는 줄\n[01:00.00]넘어가는 줄\n[01:15.50]\n');
    expect(parseLrc(formatLrc(lines))).toEqual([{ t: 5, text: '첫 줄' }, { t: -1, text: '모르는 줄' }, { t: 60, text: '넘어가는 줄' }, { t: 75.5, text: '' }]);
  });
});

describe('lyricsFromTags', () => {
  it('어느 태그든 시각이 적힌 것을 먼저 쓰고, 없으면 글만 씁니다', () => {
    expect(lyricsFromTags({ lyrics: '글만', unsyncedlyrics: '[00:01.00]시각' })).toEqual([{ t: 1, text: '시각' }]);
    expect(lyricsFromTags({ syncedlyrics: '', unsyncedlyrics: '글만' })).toEqual([{ t: -1, text: '글만' }]);
    expect(lyricsFromTags({})).toEqual([]);
  });
});

describe('decodeText', () => {
  it('UTF-8은 표식(BOM)이 있어도 없어도 읽습니다', () => {
    const bytes = new TextEncoder().encode('노래');
    expect(decodeText(bytes)).toBe('노래');
    expect(decodeText(Uint8Array.of(0xef, 0xbb, 0xbf, ...bytes))).toBe('노래');
  });
  it('UTF-8이 아니면 CP949로 읽습니다(뒤 묶음의 한글 포함)', () => {
    // "[00:01]가힣 뷁"
    expect(decodeText(Uint8Array.of(0x5b, 0x30, 0x30, 0x3a, 0x30, 0x31, 0x5d, 0xb0, 0xa1, 0xc6, 0x52, 0x20, 0x94, 0xee))).toBe('[00:01]가힣 뷁');
  });
  it('앞 묶음과 기호는 표준 해석기와 같고, 뒤 묶음까지 합치면 모든 한글이 한 번씩 나옵니다', () => {
    // Node의 해석기는 뒤 묶음을 몰라 앞 묶음과 기호·전각·낱자(0xA1~0xA4)만 견줍니다. 0xA5~0xAF는 읽지 않기로 한 줄입니다.
    const standard = new TextDecoder('euc-kr');
    const wrong: string[] = [];
    const hangul: string[] = [];
    for (let lead = 0x81; lead <= 0xc8; lead += 1) {
      for (let trail = 0x41; trail <= 0xfe; trail += 1) {
        const pair = Uint8Array.of(lead, trail);
        const text = decodeCp949(pair);
        const expected = standard.decode(pair);
        const known = expected.length === 1 && expected !== '\ufffd' && !(lead >= 0xa5 && lead <= 0xaf);
        if (known && text !== expected) wrong.push(`${lead.toString(16)}${trail.toString(16)}`);
        if (/^[가-힣]$/.test(text)) hangul.push(text);
      }
    }
    expect(wrong).toEqual([]);
    expect(hangul).toHaveLength(11172);
    expect(new Set(hangul).size).toBe(11172);
  });
});
