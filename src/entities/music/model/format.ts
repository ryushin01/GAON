// 음악 데이터를 화면에 보여 줄 글자로 바꾸는 순수 함수 모음입니다.

import type { AudioFormat, Track } from './types';

/** 샘플레이트를 kHz로 씁니다. 96000 → `96kHz`, 88200 → `88.2kHz`(딱 떨어지지 않을 때만 소수 한 자리). */
export function formatKhz(sampleRate: number): string {
  const khz = sampleRate / 1000;
  return `${Number.isInteger(khz) ? khz : khz.toFixed(1)}kHz`;
}

/** 예: FLAC 24bit/96kHz */
export function formatQuality(format: AudioFormat): string {
  return `FLAC ${format.bitDepth}bit/${formatKhz(format.sampleRate)}`;
}

/** 예: Hi-Res 24/96, FLAC 16/44.1 */
export function formatQualityShort(format: AudioFormat): string {
  const khz = formatKhz(format.sampleRate).replace('kHz', '');
  return `${isHiRes(format) ? 'Hi-Res' : 'FLAC'} ${format.bitDepth}/${khz}`;
}

/** CD(16bit/44.1kHz)와 48kHz를 넘는 음원을 하이레즈로 봅니다. */
export function isHiRes(format: AudioFormat): boolean {
  return format.bitDepth > 16 || format.sampleRate > 48000;
}

/** 가수 이름을 쉼표로 잇습니다. Pick으로 필요한 필드만 받아, 곡 전체가 없어도 부를 수 있습니다. */
export function artistLine(track: Pick<Track, 'artists'>): string {
  return track.artists.join(', ');
}

/** 예: 네온 레인 (Feat. 윤슬) */
export function displayTitle(track: Pick<Track, 'title' | 'featuring'>): string {
  return track.featuring.length ? `${track.title} (Feat. ${track.featuring.join(', ')})` : track.title;
}

/** 곡들의 파일 크기 합(바이트)입니다. 크기를 모르는 곡은 0으로 셉니다. reduce는 배열을 한 값으로 접습니다. */
export function totalFileSize(tracks: Pick<Track, 'fileSize'>[]): number {
  return tracks.reduce((sum, track) => sum + (track.fileSize ?? 0), 0);
}
