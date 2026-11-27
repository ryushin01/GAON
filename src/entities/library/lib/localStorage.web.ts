import type { LocalFileRef } from './types';

const DB_NAME = 'gaon-local-library';
const STORE = 'files';
const HEADER_BYTES = 8 * 1024 * 1024;

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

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

const urls = new Map<string, string>();
/** 재생 목록에 있는 곡입니다. 엔진이 큐를 바꿀 때마다 releaseAudioUris로 알려 줍니다. */
let inUse = new Set<string>();

async function blobUrl(key: string): Promise<string | undefined> {
  const cached = urls.get(key);
  if (cached) return cached;
  const blob = await withStore<Blob | undefined>('readonly', (s) => s.get(key));
  if (!blob) return undefined;
  const url = URL.createObjectURL(blob);
  urls.set(key, url);
  return url;
}

export async function readHeader(ref: LocalFileRef): Promise<Uint8Array> {
  if (!ref.file) throw new Error('파일을 읽을 수 없습니다.');
  return new Uint8Array(await ref.file.slice(0, HEADER_BYTES).arrayBuffer());
}

/** 브라우저와 PC 앱에서는 IndexedDB에 넣어 앱을 다시 켜도 남게 합니다. */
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

export async function downloadArt(id: string, url: string, signal?: AbortSignal): Promise<void> {
  const blob = await fetchBlob(url, signal);
  await withStore('readwrite', (s) => s.put(blob, `art:${id}`));
}

/** 저장 공간이 부족할 때 브라우저가 저장한 곡을 지우지 않도록 요청합니다. 허락하지 않아도 저장은 됩니다. */
export async function keepStoredFiles(): Promise<void> {
  try {
    await navigator.storage?.persist?.();
  } catch {
    // 허락하지 않아도 저장은 됩니다.
  }
}

export async function resolveAudioUri(id: string): Promise<string> {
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
