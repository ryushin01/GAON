import type { Track } from '@/entities/music';

import { applyFields, dropInvalid, fieldsOf, validateFields } from './localFields';

const track: Track = {
  id: 'local-a',
  source: 'local',
  title: '빛',
  artists: ['알 수 없는 가수'],
  featuring: [],
  albumTitle: '내 FLAC',
  lyricists: [],
  composers: [],
  arrangers: [],
  durationSec: 10,
  format: { sampleRate: 96000, bitDepth: 24, channels: 2 },
  uri: '',
  lyrics: [],
};

describe('내 FLAC 폼의 값', () => {
  it('태그가 없어 넣은 기본 글자는 폼에 빈칸으로 보여 줍니다', () => {
    expect(fieldsOf(track)).toEqual({ title: '빛', artists: '', albumTitle: '', genre: '', released: '', trackNumber: '' });
  });

  it('곡 정보를 폼의 값으로 바꿉니다', () => {
    const fields = fieldsOf({ ...track, artists: ['유신', '윤슬'], albumTitle: '새벽', genre: '재즈', released: '2026', trackNumber: 3 });
    expect(fields).toEqual({ title: '빛', artists: '유신, 윤슬', albumTitle: '새벽', genre: '재즈', released: '2026', trackNumber: '3' });
  });

  it('고친 값을 곡에 넣고, 비워 둔 칸은 기본값으로 둡니다', () => {
    const next = applyFields(track, { title: ' 새 제목 ', artists: '유신; 윤슬', albumTitle: '', genre: ' 시티팝 ', released: '2026-12-25', trackNumber: '7' });
    expect(next).toMatchObject({ id: 'local-a', title: '새 제목', artists: ['유신', '윤슬'], albumTitle: '내 FLAC', genre: '시티팝', released: '2026-12-25', trackNumber: 7 });
    const cleared = applyFields(next, { title: '새 제목', artists: '', albumTitle: '', genre: '', released: '', trackNumber: '' });
    expect(cleared).toMatchObject({ artists: ['알 수 없는 가수'], genre: undefined, released: undefined, trackNumber: undefined });
  });

  it('빈 제목, 모양이 다른 발매 연도, 숫자가 아닌 트랙 번호를 알려 줍니다', () => {
    const base = { title: '빛', artists: '', albumTitle: '', genre: '', released: '', trackNumber: '' };
    expect(validateFields(base)).toEqual({});
    expect(validateFields({ ...base, released: '2026-12' })).toEqual({});
    expect(Object.keys(validateFields({ ...base, title: '  ', released: '26년', trackNumber: '0' }))).toEqual(['title', 'released', 'trackNumber']);
    expect(validateFields({ ...base, released: '2026-13-01' }).released).toBeTruthy();
  });

  it('붙여 쓴 날짜 태그는 폼이 받는 모양으로 바꾸고, 알 수 없는 날짜는 그대로 보여 줍니다', () => {
    expect(fieldsOf({ ...track, released: '20190304' }).released).toBe('2019-03-04');
    expect(fieldsOf({ ...track, released: '2019.03.04' }).released).toBe('2019-03-04');
    expect(fieldsOf({ ...track, released: '2019-03-04T00:00:00Z' }).released).toBe('2019-03-04');
    expect(fieldsOf({ ...track, released: '2019' }).released).toBe('2019');
    expect(fieldsOf({ ...track, released: '봄' }).released).toBe('봄');
  });

  it('검사에 걸리는 칸만 비웁니다', () => {
    const fields = { title: '빛', artists: '유신', albumTitle: '', genre: '재즈', released: '봄', trackNumber: '10000' };
    expect(dropInvalid(fields)).toEqual({ ...fields, released: '', trackNumber: '' });
  });
});
