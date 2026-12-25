// 기기의 FLAC 파일을 골라 보관함에 넣는 흐름입니다. 파일 고르기 → 메타데이터 읽기 → (폼에서 곡 정보 확인·수정) → 저장 → 스토어에 더하기.

import * as DocumentPicker from 'expo-document-picker';
import { Platform } from 'react-native';

import { LOCAL_ID_PREFIX, readHeader, resolveArtUri, saveLocalFile, useLibraryStore, type LocalFileRef } from '@/entities/library';
import type { Track } from '@/entities/music';
import { NotFlacError, parseFlac, type FlacInfo } from '@/shared/lib';

import { applyFields, DEFAULT_ALBUM, splitArtists, UNKNOWN_ARTIST, type LocalFields } from './localFields';

/** 고른 파일 하나입니다. 메타데이터로 미리 채운 곡 정보(track)를 폼에서 고친 뒤 저장합니다. */
export type LocalDraft = { ref: LocalFileRef; track: Track; picture?: FlacInfo['picture'] };
// 읽어 낸 파일들과, FLAC이 아니거나 읽지 못해 거른 파일 이름입니다.
export type PickResult = { drafts: LocalDraft[]; rejected: string[] };

// 파일 고르기 창에서 보여 줄 파일 종류입니다. 플랫폼마다 적는 방법이 다릅니다(iOS는 UTI, Android는 MIME, 웹은 확장자).
const PICKER_TYPES = Platform.select<string[]>({
  ios: ['org.xiph.flac'],
  // 기기에 따라 FLAC의 형식이 audio/flac이 아니어서 넓게 받고 내용으로 확인합니다.
  android: ['audio/*', 'application/octet-stream'],
  default: ['.flac', 'audio/flac', 'audio/x-flac'],
});

// 파일 이름에서 확장자를 뗍니다. 태그에 제목이 없을 때 제목으로 씁니다.
function baseName(name: string) {
  return name.replace(/\.[^.]+$/, '');
}

/** 같은 파일을 다시 가져와도 중복되지 않는 id입니다. 이름의 해시 + 길이 + 샘플레이트로 만듭니다. */
function localId(name: string, durationSec: number, sampleRate: number) {
  let hash = 0;
  // 글자마다 31을 곱해 더하는 간단한 해시입니다. `| 0`으로 32비트 정수 범위에 가둡니다.
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return `${LOCAL_ID_PREFIX}${(hash >>> 0).toString(36)}-${Math.round(durationSec)}-${sampleRate}`;
}

// 읽은 메타데이터를 앱의 곡 모양(Track)으로 바꿉니다. 태그가 없으면 파일 이름과 기본 글자로 채웁니다.
export function toLocalTrack(name: string, info: ReturnType<typeof parseFlac>): Track {
  const { tags } = info;
  return {
    id: localId(name, info.durationSec, info.sampleRate),
    source: 'local',
    title: tags.title || baseName(name),
    artists: tags.artist && splitArtists(tags.artist).length ? splitArtists(tags.artist) : [UNKNOWN_ARTIST],
    featuring: [],
    albumTitle: tags.album || DEFAULT_ALBUM,
    genre: tags.genre,
    released: tags.date,
    trackNumber: tags.tracknumber ? Number.parseInt(tags.tracknumber, 10) || undefined : undefined,
    lyricists: [],
    composers: [],
    arrangers: [],
    durationSec: info.durationSec,
    format: { sampleRate: info.sampleRate, bitDepth: info.bitDepth, channels: info.channels },
    // 주소는 비워 둡니다. 재생 직전에 저장소에서 실제 주소를 구합니다.
    uri: '',
    // 태그의 가사는 시각 정보가 없어 t를 -1로 둡니다(따라가며 강조하지 않음).
    lyrics: tags.lyrics ? tags.lyrics.split(/\r?\n/).filter(Boolean).map((text) => ({ t: -1, text })) : [],
  };
}

// 이미 등록한 파일을 다시 고르면, 고쳐 둔 곡 정보가 태그 값으로 되돌아가지 않게 저장된 값으로 폼을 채웁니다.
function withSavedInfo(track: Track): Track {
  const saved = useLibraryStore.getState().localTracks.find((t) => t.id === track.id);
  if (!saved) return track;
  const { title, artists, albumTitle, genre, released, trackNumber } = saved;
  return { ...track, title, artists, albumTitle, genre, released, trackNumber };
}

// 고른 파일의 앞부분만 읽어 메타데이터를 꺼냅니다. 하나가 실패해도 나머지는 계속 읽습니다.
async function readDrafts(refs: LocalFileRef[]): Promise<PickResult> {
  const result: PickResult = { drafts: [], rejected: [] };
  for (const ref of refs) {
    try {
      // FLAC이 아니면 여기서 NotFlacError가 납니다.
      const info = parseFlac(await readHeader(ref));
      result.drafts.push({ ref, track: withSavedInfo(toLocalTrack(ref.name, info)), picture: info.picture });
    } catch (error) {
      // FLAC이 아닌 것은 흔한 일이라 조용히 거르고, 그 밖의 실패만 콘솔에 남깁니다.
      if (!(error instanceof NotFlacError)) console.warn('FLAC 읽기 실패', error);
      result.rejected.push(ref.name);
    }
  }
  return result;
}

/** 파일 선택 창을 띄우고 고른 파일의 메타데이터를 읽습니다. 아직 저장하지 않습니다. 취소하면 null을 돌려줍니다. */
export async function pickFlac(): Promise<PickResult | null> {
  const picked = await DocumentPicker.getDocumentAsync({ type: PICKER_TYPES, multiple: true, copyToCacheDirectory: true });
  if (picked.canceled) return null;
  return readDrafts(picked.assets.map((a) => ({ uri: a.uri, name: a.name, file: a.file })));
}

/** 폼에서 확인한 곡 정보로 파일을 앱 안에 저장하고 보관함에 더합니다. 파일은 이 기기에만 두고 서버로 올리지 않습니다. */
export async function registerLocal(draft: LocalDraft, fields: LocalFields): Promise<void> {
  const track = applyFields(draft.track, fields);
  await saveLocalFile(track.id, draft.ref, draft.picture);
  const artUri = await resolveArtUri(track.id);
  const store = useLibraryStore.getState();
  store.addLocalTracks([track]);
  if (artUri) store.setLocalArt({ [track.id]: artUri });
}

/** 등록한 곡의 정보를 고칩니다. 고친 곡을 돌려줘 재생 목록에도 반영할 수 있게 합니다. */
export function updateLocal(track: Track, fields: LocalFields): Track {
  const next = applyFields(track, fields);
  const { title, artists, albumTitle, genre, released, trackNumber } = next;
  useLibraryStore.getState().updateLocalTrack(track.id, { title, artists, albumTitle, genre, released, trackNumber });
  return next;
}

/** 저장된 곡의 앨범 아트 주소를 앱을 켤 때 다시 구합니다(웹의 blob 주소는 앱을 끄면 사라집니다). */
export async function restoreLocalArt(): Promise<void> {
  const { localTracks, setLocalArt } = useLibraryStore.getState();
  // 곡마다 주소 구하기를 동시에 시작하고 모두 끝나기를 기다립니다. 주소가 없는 곡은 걸러 냅니다.
  const entries = await Promise.all(localTracks.map(async (t) => [t.id, await resolveArtUri(t.id)] as const));
  setLocalArt(Object.fromEntries(entries.filter((e): e is readonly [string, string] => Boolean(e[1]))));
}
