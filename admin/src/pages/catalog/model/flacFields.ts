// 고른 FLAC 파일의 메타데이터를 곡 폼의 칸 값으로 바꿉니다(순수 함수). 폼은 이 값으로 칸을 미리 채우고, 운영자가 확인·수정한 뒤 저장합니다.

import { BIT_DEPTHS, SAMPLE_RATES, type Album } from '@admin/shared/api';
import { formatRate, type FlacInfo } from '@admin/shared/lib';

/** 칸 이름 → 채울 값입니다. 파일에서 알 수 없는 칸은 넣지 않아 적어 둔 값을 지우지 않습니다. */
export type FlacFields = Partial<Record<'id' | 'title' | 'albumId' | 'trackNumber' | 'artists' | 'genre' | 'audioPath' | 'durationSec' | 'sampleRate' | 'bitDepth' | 'channels' | 'fileSize', string>>;

// 숫자 목록에 들어 있는지 봅니다(as const 배열의 includes는 같은 리터럴 타입만 받아 number로 넓혀 견줍니다).
const has = (list: readonly number[], value: number) => list.includes(value);

/** 파일 이름을 곡 ID·음원 경로에 쓸 수 있는 글자(영문 소문자·숫자·붙임표)로 바꿉니다. 한글 이름처럼 남는 글자가 없으면 빈 글자입니다. */
export function slugOf(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

/** 카탈로그가 받는 음질이 아니면 까닭을 돌려줍니다. 받는 음질이면 null입니다. */
export function unsupportedQuality(info: FlacInfo): string | null {
  if (has(SAMPLE_RATES, info.sampleRate) && has(BIT_DEPTHS, info.bitDepth)) return null;
  return `이 파일은 ${info.bitDepth}bit/${formatRate(info.sampleRate)}입니다. 카탈로그는 ${BIT_DEPTHS.join('·')}bit, ${SAMPLE_RATES.map(formatRate).join('·')}만 받습니다.`;
}

/**
 * 메타데이터를 폼의 칸 값으로 바꿉니다. isNew(곡 추가)일 때만 곡 ID와 음원 경로를 채웁니다.
 * 앨범은 태그의 앨범 이름과 같은 이름의 앨범이 카탈로그에 있을 때만 고릅니다.
 */
export function flacToFields(file: { name: string; size: number }, info: FlacInfo, albums: Album[], isNew: boolean): FlacFields {
  const { tags } = info;
  const slug = slugOf(file.name);
  const album = tags.album ? albums.find((a) => a.title.trim().toLowerCase() === tags.album?.trim().toLowerCase()) : undefined;
  const trackNumber = tags.tracknumber ? Number.parseInt(tags.tracknumber, 10) : Number.NaN;
  return {
    ...(isNew && slug ? { id: slug } : {}),
    title: tags.title?.trim() || file.name.replace(/\.[^.]+$/, ''),
    ...(album ? { albumId: album.id } : {}),
    ...(trackNumber > 0 ? { trackNumber: String(trackNumber) } : {}),
    ...(tags.artist ? { artists: tags.artist.split(/\s*[,;]\s*/).filter(Boolean).join(', ') } : {}),
    ...(tags.genre ? { genre: tags.genre.trim() } : {}),
    // 수정할 때는 음원 경로를 그대로 둡니다. 고른 파일은 이 기기에만 남으므로, 경로를 바꿔 게시하면 공개 미디어에 없는 파일을 가리켜 곡이 앱에서 빠집니다.
    ...(isNew && slug ? { audioPath: `audio/${slug}.flac` } : {}),
    // 길이는 소수 둘째 자리까지만 둡니다.
    durationSec: String(Math.round(info.durationSec * 100) / 100),
    sampleRate: String(info.sampleRate),
    bitDepth: String(info.bitDepth),
    channels: String(info.channels),
    fileSize: String(file.size),
  };
}
