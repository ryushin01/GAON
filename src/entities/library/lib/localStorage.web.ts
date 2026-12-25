// 기기에 저장하는 파일을 다루는 곳입니다(웹·PC 앱용). 브라우저에는 파일 폴더가 없어 IndexedDB에 넣습니다.
// IndexedDB는 브라우저 안의 데이터베이스로, 큰 파일(Blob)도 넣을 수 있고 앱을 다시 켜도 남습니다.

import { folderUri, isFolderTrack } from './localId';
import type { LocalFileRef } from './types';

// 데이터베이스 이름과 그 안의 저장 칸(object store) 이름입니다. 키는 `audio:곡id`, `art:곡id`입니다.
const DB_NAME = 'gaon-local-library';
const STORE = 'files';
const HEADER_BYTES = 8 * 1024 * 1024;

// IndexedDB는 콜백으로 결과를 알려 주는 옛 방식이라 Promise로 감싸 await로 쓸 수 있게 합니다.
// onupgradeneeded는 처음 열 때(버전 1) 한 번 불려 저장 칸을 만듭니다.
function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/** 저장 칸을 열어 작업 하나를 하고 닫습니다. 거래(transaction)가 끝나야 실제로 저장되므로 oncomplete에서 결과를 돌려줍니다. */
async function withStore<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb();
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const request = run(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(request.result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  }).finally(() => db.close());
}

// 만들어 둔 재생 주소(blob URL)입니다. 같은 파일에 주소를 여러 번 만들지 않게 기억합니다.
const urls = new Map<string, string>();
/** 재생 목록에 있는 곡입니다. 엔진이 큐를 바꿀 때마다 releaseAudioUris로 알려 줍니다. */
let inUse = new Set<string>();

// 저장한 Blob을 꺼내 브라우저가 재생할 수 있는 주소(blob:…)로 만듭니다. 이 주소는 놓아 줄 때까지 파일 데이터를 붙잡습니다.
async function blobUrl(key: string): Promise<string | undefined> {
  const cached = urls.get(key);
  if (cached) return cached;
  const blob = await withStore<Blob | undefined>('readonly', (s) => s.get(key));
  if (!blob) return undefined;
  const url = URL.createObjectURL(blob);
  urls.set(key, url);
  return url;
}

/** 파일 앞부분만 잘라 읽습니다(slice는 복사하지 않고 범위만 가리킵니다). */
export async function readHeader(ref: LocalFileRef): Promise<Uint8Array> {
  if (!ref.file) throw new Error('파일을 읽을 수 없습니다.');
  return new Uint8Array(await ref.file.slice(0, HEADER_BYTES).arrayBuffer());
}

/** 브라우저와 PC 앱에서는 IndexedDB에 넣어 앱을 다시 켜도 남게 합니다. 형식을 audio/flac으로 맞춰 재생기가 알아보게 합니다. */
export async function saveLocalFile(id: string, ref: LocalFileRef, art?: { mime: string; data: Uint8Array }): Promise<void> {
  if (!ref.file) throw new Error('파일을 읽을 수 없습니다.');
  const audio = ref.file.slice(0, ref.file.size, 'audio/flac');
  await withStore('readwrite', (s) => s.put(audio, `audio:${id}`));
  if (art) {
    const blob = new Blob([art.data.slice()], { type: art.mime });
    await withStore('readwrite', (s) => s.put(blob, `art:${id}`));
  }
}

/**
 * FLAC·앨범 아트를 Blob으로 받습니다. 큰 파일이라 시간 제한을 두지 않고, 실패하면 다시 받지 않고 바로 알립니다
 * (오프라인 저장이 곡마다 실패를 모아 다시 하기를 보여 줌). 취소하면 signal의 이유(AbortError)로 실패합니다.
 */
async function fetchBlob(url: string, signal?: AbortSignal): Promise<Blob> {
  // ky는 오프라인 저장 때만 쓰므로 첫 묶음에 넣지 않고 처음 쓸 때 받습니다(앱에 든 파일이라 오프라인에서도 받음).
  const { default: ky, isHTTPError } = await import('ky');
  try {
    return await ky.get(url, { signal, retry: 0, timeout: false }).blob();
  } catch (error) {
    if (isHTTPError(error)) throw new Error(`파일을 받지 못했습니다. (${error.response.status})`);
    throw error;
  }
}

/** 스트리밍 곡을 받아 IndexedDB에 넣습니다(오프라인 저장). 내 FLAC과 같은 자리에 두어 같은 방법으로 재생합니다. */
export async function downloadAudio(id: string, url: string, signal?: AbortSignal): Promise<void> {
  const blob = await fetchBlob(url, signal);
  const audio = blob.type === 'audio/flac' ? blob : blob.slice(0, blob.size, 'audio/flac');
  await withStore('readwrite', (s) => s.put(audio, `audio:${id}`));
}

/** 앨범 아트를 받아 IndexedDB에 넣습니다. */
export async function downloadArt(id: string, url: string, signal?: AbortSignal): Promise<void> {
  const blob = await fetchBlob(url, signal);
  await withStore('readwrite', (s) => s.put(blob, `art:${id}`));
}

/** 저장 공간이 부족할 때 브라우저가 저장한 곡을 지우지 않도록 요청합니다. 허락하지 않아도 저장은 됩니다. */
export async function keepStoredFiles(): Promise<void> {
  try {
    await navigator.storage?.persist?.();
  } catch {
  }
}

/** 저장한 곡의 재생 주소입니다. 없으면 오류를 던져 엔진이 스트리밍으로 넘어가게 합니다. */
export async function resolveAudioUri(id: string): Promise<string> {
  // 음악 폴더의 곡은 저장소에 복사하지 않고 원본 파일의 주소로 재생합니다.
  if (isFolderTrack(id)) return folderUri('audio', id);
  const url = await blobUrl(`audio:${id}`);
  if (!url) throw new Error('저장된 파일을 찾을 수 없습니다.');
  return url;
}

/** keep(재생 목록의 곡)에 없는 곡의 재생 주소를 놓습니다. 붙잡고 있던 파일 데이터를 브라우저가 치울 수 있습니다. */
export function releaseAudioUris(keep: string[]): void {
  inUse = new Set(keep);
  const kept = new Set(keep.map((id) => `audio:${id}`));
  for (const [key, url] of urls) {
    if (key.startsWith('audio:') && !kept.has(key)) {
      URL.revokeObjectURL(url);
      urls.delete(key);
    }
  }
}

/** 음원이 저장된 곡의 id 목록입니다. 웹 전용이라 앱의 공개 API에는 없고, 운영 어드민(admin/src/shared/lib/localAudio.ts)이 씁니다. */
export async function listAudioIds(): Promise<string[]> {
  const keys = await withStore('readonly', (s) => s.getAllKeys());
  return keys.flatMap((key) => (typeof key === 'string' && key.startsWith('audio:') ? [key.slice('audio:'.length)] : []));
}

/** 저장한 곡의 앞부분과 전체 크기입니다. 음악 폴더의 같은 곡을 알아보는 데 씁니다. 없으면 null입니다. */
export async function readStoredHead(id: string, bytes: number): Promise<{ head: Uint8Array; size: number } | null> {
  const blob = await withStore<Blob | undefined>('readonly', (s) => s.get(`audio:${id}`));
  return blob ? { head: new Uint8Array(await blob.slice(0, bytes).arrayBuffer()), size: blob.size } : null;
}

/** 저장한 앨범 아트의 주소입니다. 없으면 undefined입니다. */
export async function resolveArtUri(id: string): Promise<string | undefined> {
  return blobUrl(`art:${id}`);
}

/**
 * 저장한 파일을 지우고 true를 돌려줍니다. 앨범 아트 주소는 바로 놓습니다. release가 false면 재생 목록에 있는 곡의
 * 재생 주소는 놓지 않아 재생이 끊기지 않고(주소가 파일 데이터를 붙잡음), 곡이 큐에서 빠질 때 releaseAudioUris가 놓습니다.
 */
export async function deleteLocalFile(id: string, { release = true }: { release?: boolean } = {}): Promise<boolean> {
  for (const key of [`audio:${id}`, `art:${id}`]) {
    const url = urls.get(key);
    if (url && (release || key.startsWith('art:') || !inUse.has(id))) {
      URL.revokeObjectURL(url);
      urls.delete(key);
    }
    await withStore('readwrite', (s) => s.delete(key));
  }
  return true;
}
