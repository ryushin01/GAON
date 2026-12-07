// 카탈로그를 받아 화면이 쓰는 모양으로 바꾸고, 못 받으면 앱에 든 데모 카탈로그로 넘어가는 곳입니다.

import { useQuery } from '@tanstack/react-query';

import { restQuery } from '@/shared/api';
import { MEDIA_BASE_URL } from '@/shared/config';
import { matchesSearch } from '@/shared/lib';

import type { Album, Artist, Catalog, LyricLine, Track } from '../model/types';

import { REMOTE_CATALOG, type CatalogData } from './catalogQuery';
import { readSnapshot } from './snapshot';

// catalog.json에 적힌 그대로의 모양(Raw)입니다. 주소 대신 상대 경로(audioPath 등)가 들어 있습니다.
// `Omit<Track, …> & {…}`은 Track에서 몇 필드를 빼고 다른 필드를 더한 타입입니다.
type RawTrack = Omit<Track, 'source' | 'format' | 'uri' | 'artUri' | 'discUri'> & {
  sampleRate: number;
  bitDepth: number;
  channels: number;
  audioPath: string;
  artPath: string;
  discPath?: string;
  lyrics: LyricLine[];
};
type RawAlbum = Omit<Album, 'artUri' | 'discUri'> & { artPath: string; discPath?: string };
export type RawCatalog = { artists: Artist[]; albums: RawAlbum[]; tracks: RawTrack[] };

/**
 * 받은 카탈로그의 상대 경로를 주소로 바꿉니다.
 * audioBaseFor는 곡마다 음원 주소의 앞부분을 정합니다(오프라인 데모는 앱에 든 곡만 앱 안의 주소를 씁니다).
 */
export function toCatalog(
  raw: RawCatalog,
  baseUrl: string = MEDIA_BASE_URL,
  audioBaseFor: (audioPath: string) => string = () => baseUrl,
): Catalog {
  // 구조 분해로 바꿀 필드만 꺼내고 나머지(...rest)는 그대로 옮깁니다. 음질 세 값은 format 하나로 묶습니다.
  const tracks: Track[] = raw.tracks.map(({ sampleRate, bitDepth, channels, audioPath, artPath, discPath, ...rest }) => ({
    ...rest,
    source: 'stream',
    format: { sampleRate, bitDepth, channels },
    uri: `${audioBaseFor(audioPath)}/${audioPath}`,
    artUri: `${baseUrl}/${artPath}`,
    discUri: discPath ? `${baseUrl}/${discPath}` : undefined,
  }));
  const albums: Album[] = raw.albums.map(({ artPath, discPath, ...rest }) => ({
    ...rest,
    artUri: `${baseUrl}/${artPath}`,
    discUri: discPath ? `${baseUrl}/${discPath}` : undefined,
  }));
  return {
    artists: raw.artists,
    albums,
    tracks,
    // id로 바로 찾는 표입니다. `[id, 값]` 쌍의 배열을 넘기면 Map이 됩니다.
    tracksById: new Map(tracks.map((t) => [t.id, t])),
    albumsById: new Map(albums.map((a) => [a.id, a])),
  };
}

/**
 * RestLink는 catalog.json에 없는 필드를 null로 채우고 맨 위에 __typename을 붙입니다.
 * 받은 JSON과 같은 모양이 되도록 둘 다 지웁니다(없는 선택 필드는 원래처럼 undefined).
 * 배열과 객체 안쪽까지 스스로를 다시 불러(재귀) 끝까지 내려갑니다.
 */
function withoutRestFillers(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(withoutRestFillers);
  if (typeof value !== 'object' || value === null) return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([key, field]) => field !== null && key !== '__typename')
      .map(([key, field]) => [key, withoutRestFillers(field)]),
  );
}

/** 형식이 어긋나면 화면을 그리다 깨지는 대신 불러오기 실패로 안내합니다. 바깥 데이터는 쓰기 전에 모양을 확인합니다. */
export function parseRawCatalog(value: unknown): RawCatalog {
  const raw = withoutRestFillers(value) as Partial<RawCatalog> | null;
  if (!raw || !Array.isArray(raw.artists) || !Array.isArray(raw.albums) || !Array.isArray(raw.tracks)) {
    throw new Error('카탈로그 형식이 올바르지 않습니다.');
  }
  return raw as RawCatalog;
}

/** 공개 미디어의 catalog.json을 Apollo 쿼리로 읽습니다. 8초 시간 초과는 Apollo 클라이언트(shared/api)가 겁니다. */
async function fetchRemoteCatalog(): Promise<Catalog> {
  // Pages의 HTML이 미리 받아 둔 응답(preload)을 그대로 쓰도록, 브라우저 fetch 기본값과 같은 Accept로 요청합니다.
  const data = await restQuery<CatalogData>(REMOTE_CATALOG, { headers: { Accept: '*/*' } });
  // 없는 파일(404)은 RestLink가 null로 돌려줍니다. 받지 못한 것과 같이 다룹니다.
  if (!data?.catalog) throw new Error('카탈로그를 불러오지 못했습니다. (404)');
  return toCatalog(parseRawCatalog(data.catalog));
}

/**
 * 공개 미디어를 먼저 받고, 연결이 끊겼거나 서버가 답하지 않으면 앱에 든 데모 카탈로그(스냅숏)를 씁니다.
 * 스냅숏도 못 읽으면 처음 오류로 실패합니다(사용자에게는 원래 문제를 알려 주는 것이 맞습니다).
 */
export async function fetchCatalog(): Promise<Catalog> {
  try {
    return await fetchRemoteCatalog();
  } catch (error) {
    try {
      const { raw, baseUrl, audioBaseFor } = await readSnapshot();
      return { ...toCatalog(parseRawCatalog(raw), baseUrl, audioBaseFor), snapshot: true };
    } catch {
      throw error;
    }
  }
}

// 앱을 켜자마자 보낸 요청입니다. 화면이 처음 찾을 때 이어받습니다.
let early: Promise<Catalog> | null = null;

/** 앱을 켜자마자 카탈로그를 받기 시작합니다. 화면이 처음 찾을 때 이 결과를 이어받습니다. */
export function prefetchCatalog() {
  early ??= fetchCatalog();
  // 실패는 화면이 다시 요청할 때 처리합니다. 여기서는 "처리되지 않은 오류" 경고만 막습니다.
  early.catch(() => undefined);
}

// 미리 보낸 요청이 있으면 한 번만 이어받고 비웁니다. 그 뒤의 다시 받기는 새 요청을 보냅니다.
function loadCatalog() {
  const pending = early;
  early = null;
  return pending ?? fetchCatalog();
}

/** 화면이 카탈로그를 쓰는 훅입니다. 같은 queryKey를 쓰는 모든 화면이 한 번 받은 결과를 나눠 씁니다. */
export function useCatalog() {
  return useQuery({
    queryKey: ['catalog'],
    queryFn: loadCatalog,
    // 받은 데이터를 "신선하다"고 보는 시간입니다. 그동안은 다시 받지 않습니다.
    // 데모 카탈로그를 보여 주는 중이면 1분으로 짧게 두어, 화면을 옮길 때 공개 미디어에 다시 붙어 봅니다.
    staleTime: (query) => (query.state.data?.snapshot ? 60 * 1000 : 60 * 60 * 1000),
  });
}

/** 발매일이 최근인 순서로 앨범을 돌려줍니다. sort는 배열을 직접 바꾸므로 복사본을 정렬합니다. */
export function latestAlbums(catalog: Catalog): Album[] {
  return [...catalog.albums].sort((a, b) => b.released.localeCompare(a.released));
}

/** 순위가 있는 곡을 앞에서부터 limit개 돌려줍니다(카탈로그의 곡은 이미 순위순). */
export function chartTracks(catalog: Catalog, limit = 100): Track[] {
  return catalog.tracks.filter((t) => t.rank != null).slice(0, limit);
}

/** 곡들의 장르를 겹치지 않게 모읍니다. `(g): g is string`은 걸러 낸 뒤의 타입이 string임을 알려 주는 타입 가드입니다. */
export function genresOf(tracks: Track[]): string[] {
  return [...new Set(tracks.map((t) => t.genre).filter((g): g is string => Boolean(g)))];
}

/** 제목, 가수, 피처링, 앨범, 장르, 크레딧에서 찾습니다. 띄어쓰기를 무시하고 한글은 초성으로도 찾습니다. */
export function matchesQuery(track: Track, query: string): boolean {
  if (!query.trim()) return false;
  return [track.title, track.albumTitle, track.genre ?? '', ...track.artists, ...track.featuring, ...track.lyricists, ...track.composers]
    .some((v) => matchesSearch(v, query));
}
