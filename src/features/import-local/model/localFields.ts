// 내 FLAC을 등록·수정하는 폼의 값입니다. 곡(Track)과 폼의 글자 값을 서로 바꾸고, 입력을 검사합니다(순수 함수).

import type { Track } from '@/entities/music';

/** 폼의 칸입니다. 입력 칸이 그대로 쓰도록 모두 글자로 둡니다. */
export type LocalFields = { title: string; artists: string; albumTitle: string; genre: string; released: string; trackNumber: string };
export type LocalFieldErrors = Partial<Record<keyof LocalFields, string>>;

// 태그에 가수·앨범이 없을 때 넣는 기본 글자입니다. 폼에는 빈칸으로 보여 주고, 비워 둔 채 저장하면 다시 이 글자를 씁니다.
export const UNKNOWN_ARTIST = '알 수 없는 가수';
export const DEFAULT_ALBUM = '내 FLAC';

// 발매일은 연도만(2026), 연·월(2026-12), 연·월·일(2026-12-25)을 받습니다.
const RELEASED = /^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/;

/** 가수가 여럿이면 쉼표나 세미콜론으로 적혀 있어 나눕니다. */
export function splitArtists(value: string): string[] {
  return value.split(/\s*[,;]\s*/).map((name) => name.trim()).filter(Boolean);
}

/** 태그의 날짜(20190304, 2019.03.04, 2019-03-04T00:00:00Z)를 폼이 받는 2019-03-04로 바꿉니다. 다른 모양은 그대로 둡니다. */
function normalizeReleased(value: string) {
  return value.trim().replace(/^(\d{4})([-./]?)(\d{2})\2(\d{2})(?:[T ].*)?$/, '$1-$3-$4');
}

/** 곡 정보를 폼의 첫 값으로 바꿉니다. */
export function fieldsOf(track: Track): LocalFields {
  const artists = track.artists.join(', ');
  return {
    title: track.title,
    artists: artists === UNKNOWN_ARTIST ? '' : artists,
    albumTitle: track.albumTitle === DEFAULT_ALBUM ? '' : track.albumTitle,
    genre: track.genre ?? '',
    released: normalizeReleased(track.released ?? ''),
    trackNumber: track.trackNumber ? String(track.trackNumber) : '',
  };
}

/** 잘못 적은 칸과 고치는 방법을 돌려줍니다. 문제가 없으면 빈 객체입니다. */
export function validateFields(fields: LocalFields): LocalFieldErrors {
  const errors: LocalFieldErrors = {};
  if (!fields.title.trim()) errors.title = '제목이 비어 있습니다. 곡 제목을 입력해 주세요.';
  const released = fields.released.trim();
  if (released && !RELEASED.test(released)) errors.released = '발매 연도는 2026 또는 2026-12-25처럼 적어 주세요.';
  const trackNumber = fields.trackNumber.trim();
  if (trackNumber && !/^[1-9]\d{0,3}$/.test(trackNumber)) errors.trackNumber = '트랙 번호는 1 이상의 숫자로 적어 주세요.';
  return errors;
}

/** 검사에 걸리는 칸만 비웁니다. 확인 창 없이 저장할 때, 나중에 고칠 수 없는 값이 남지 않게 합니다. */
export function dropInvalid(fields: LocalFields): LocalFields {
  const emptied = Object.fromEntries(Object.keys(validateFields(fields)).map((key) => [key, '']));
  return { ...fields, ...emptied };
}

/** 폼의 값을 곡에 넣습니다. 비워 둔 가수·앨범은 기본 글자로, 비워 둔 장르·발매일·트랙 번호는 없는 값으로 둡니다. */
export function applyFields(track: Track, fields: LocalFields): Track {
  const artists = splitArtists(fields.artists);
  return {
    ...track,
    title: fields.title.trim(),
    artists: artists.length ? artists : [UNKNOWN_ARTIST],
    albumTitle: fields.albumTitle.trim() || DEFAULT_ALBUM,
    genre: fields.genre.trim() || undefined,
    released: fields.released.trim() || undefined,
    trackNumber: fields.trackNumber.trim() ? Number(fields.trackNumber.trim()) : undefined,
  };
}
