// 기기에 저장하는 파일(내 FLAC, 오프라인 저장한 곡과 앨범 아트)을 다루는 곳입니다(앱용).
// 같은 이름의 localStorage.web.ts가 웹·PC 앱용이고, 두 파일은 같은 함수를 같은 모양으로 내보냅니다.

import { Directory, File, Paths } from 'expo-file-system';

import type { LocalFileRef } from './types';

// 저장 폴더입니다. 문서 폴더 아래 local-library에 `곡id.flac`, `곡id.jpg`로 둡니다. 부를 때마다 새로 만들어 경로가 바뀌어도 따라갑니다.
const root = () => new Directory(Paths.document, 'local-library');
// 메타데이터를 읽으려고 파일 앞에서 읽는 최대 크기(8MB)입니다. 큰 앨범 아트가 들어 있어도 넉넉합니다.
const HEADER_BYTES = 8 * 1024 * 1024;

// 폴더가 없으면 만듭니다. intermediates는 중간 폴더도 함께 만들라는 뜻입니다.
function ensureRoot() {
  const dir = root();
  if (!dir.exists) dir.create({ intermediates: true });
  return dir;
}

// 그림 형식(MIME) → 확장자 표입니다. 표에 없으면 jpg로 봅니다.
const EXT: Record<string, string> = { 'image/png': 'png', 'image/webp': 'webp' };
const ART_EXTS = ['jpg', 'png', 'webp'];

/** 재생 목록에 있는 곡입니다. 엔진이 큐를 바꿀 때마다 releaseAudioUris로 알려 줍니다. */
let inUse = new Set<string>();
/** 재생 목록에 있어 지우기를 미룬 곡 파일입니다. 재생기가 그 경로로 곡을 열어야 합니다. */
const deferred = new Set<string>();

// id의 파일을 확장자마다 찾아 지웁니다.
function removeFiles(id: string, exts: string[]) {
  for (const ext of exts) {
    const file = new File(root(), `${id}.${ext}`);
    if (file.exists) file.delete();
  }
}

/** 파일 앞부분을 읽습니다. 다 읽은 뒤에는 실패하더라도 꼭 닫도록 finally에 close를 둡니다. */
export async function readHeader(ref: LocalFileRef): Promise<Uint8Array> {
  const file = new File(ref.uri);
  const handle = file.open();
  try {
    return handle.readBytes(Math.min(HEADER_BYTES, handle.size ?? HEADER_BYTES));
  } finally {
    handle.close();
  }
}

/** 앱을 다시 켜도 남도록 문서 폴더로 옮깁니다. 절대 경로는 앱 업데이트 때 바뀔 수 있어 저장하지 않습니다(id로 다시 찾음). */
export async function saveLocalFile(id: string, ref: LocalFileRef, art?: { mime: string; data: Uint8Array }): Promise<void> {
  const dir = ensureRoot();
  new File(ref.uri).copy(new File(dir, `${id}.flac`));
  if (art) {
    const target = new File(dir, `${id}.${EXT[art.mime] ?? 'jpg'}`);
    target.create({ overwrite: true });
    target.write(art.data);
  }
}

/** 받다 실패하면 반쯤 쓴 파일(Android)을 지웁니다. */
async function download(url: string, target: File): Promise<void> {
  try {
    await File.downloadFileAsync(url, target, { idempotent: true });
  } catch (error) {
    if (target.exists) target.delete();
    throw error;
  }
}

/**
 * 스트리밍 곡을 받아 문서 폴더에 넣습니다(오프라인 저장). 내 FLAC과 같은 자리에 두어 같은 방법으로 재생합니다.
 * 앱의 내려받기는 도중에 멈출 수 없어, 취소는 받은 뒤에 부르는 쪽이 지웁니다(그래서 _signal은 쓰지 않습니다).
 */
export async function downloadAudio(id: string, url: string, _signal?: AbortSignal): Promise<void> {
  const target = new File(ensureRoot(), `${id}.flac`);
  // 지우기를 미뤄 둔 같은 곡을 다시 저장하면 남은 파일을 그대로 쓰고, 나중에 지우지 않습니다. 같은 자리에 다시 받다
  // 실패하면 재생 목록이 열 파일까지 지워지기 때문입니다. 미뤄 둔 파일은 끝까지 받은 곡입니다(받다 실패하면 지움).
  if (deferred.delete(id) && target.exists) return;
  await download(url, target);
}

/** 앨범 아트를 받습니다. 주소 끝의 확장자를 보고 저장할 확장자를 정합니다. */
export async function downloadArt(id: string, url: string, _signal?: AbortSignal): Promise<void> {
  const ext = /\.(png|webp)(?:$|\?)/i.exec(url)?.[1]?.toLowerCase() ?? 'jpg';
  await download(url, new File(ensureRoot(), `${id}.${ext}`));
}

/** 앱의 문서 폴더는 운영체제가 지우지 않습니다. 웹과 모양을 맞추려고 빈 함수를 둡니다. */
export async function keepStoredFiles(): Promise<void> {}

/** 저장한 곡의 파일 주소입니다. 없으면 오류를 던져 엔진이 스트리밍으로 넘어가게 합니다. */
export async function resolveAudioUri(id: string): Promise<string> {
  const file = new File(root(), `${id}.flac`);
  if (!file.exists) throw new Error('저장된 파일을 찾을 수 없습니다.');
  return file.uri;
}

/** 앱은 파일 경로로 재생해 놓을 재생 주소는 없고, 큐에서 빠진 곡 중 지우기를 미뤄 둔 파일을 지웁니다. */
export function releaseAudioUris(keep: string[]): void {
  inUse = new Set(keep);
  // 돌면서 Set에서 지우므로 복사본(`[...deferred]`)을 돕니다.
  for (const id of [...deferred]) {
    if (inUse.has(id)) continue;
    deferred.delete(id);
    try {
      // 지우지 못한 파일은 보관함의 지울 목록(fileTrash)에 남아 앱을 다시 켤 때 지웁니다.
      removeFiles(id, ['flac']);
    } catch {
    }
  }
}

/** 음악 폴더는 PC 앱에만 있어 견줄 일이 없습니다. 웹과 모양을 맞추려고 둡니다. */
export async function readStoredHead(_id: string, _bytes: number): Promise<{ head: Uint8Array; size: number } | null> {
  return null;
}

/** 저장한 앨범 아트의 주소입니다. 확장자를 차례로 찾아보고 없으면 undefined입니다. */
export async function resolveArtUri(id: string): Promise<string | undefined> {
  for (const ext of ART_EXTS) {
    const file = new File(root(), `${id}.${ext}`);
    if (file.exists) return file.uri;
  }
  return undefined;
}

/**
 * 저장한 파일을 지우고 true를 돌려줍니다. 앨범 아트는 바로 지웁니다. release가 false면 재생 목록에 있는 곡 파일은
 * 곡이 큐에서 빠질 때까지 지우기를 미루고 false를 돌려줍니다. 재생기는 곡을 올릴 때 받은 경로로 파일을 엽니다.
 */
export async function deleteLocalFile(id: string, { release = true }: { release?: boolean } = {}): Promise<boolean> {
  removeFiles(id, ART_EXTS);
  if (!release && inUse.has(id)) {
    deferred.add(id);
    return false;
  }
  deferred.delete(id);
  removeFiles(id, ['flac']);
  return true;
}
