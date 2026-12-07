// 오프라인 저장의 본체입니다. 받을 곡을 줄 세워 하나씩 받고, 멈추기·삭제·실패 처리와 진행 상태를 맡습니다.

import { useMemo } from 'react';
import { create } from 'zustand';

import { deleteLocalFile, downloadArt, downloadAudio, keepStoredFiles, LOCAL_ID_PREFIX, resolveArtUri, useLibraryStore } from '@/entities/library';
import { totalFileSize, type Track } from '@/entities/music';

/** 받지 못한 까닭입니다. 기기 저장 공간이 모자랐거나(storage), 그 밖에는 받는 길(인터넷)의 문제로 봅니다. */
export type SaveFailure = 'network' | 'storage';

type SaveState = {
  /** 받을 곡입니다. 받는 중인 곡도 받을 때까지 맨 앞에 남습니다. */
  queue: Track[];
  /** 받는 중인 곡 id입니다. */
  current: string | null;
  /** 받지 못한 곡과 까닭입니다. 다시 저장하면 지웁니다. */
  failed: { id: string; reason: SaveFailure }[];
};

/** 오프라인 저장의 진행 상태입니다. 앱을 다시 켜면 남지 않습니다(받던 곡은 다시 저장해야 함). */
export const useOfflineSave = create<SaveState>(() => ({ queue: [], current: null, failed: [] }));

// 받는 작업이 돌고 있는지와, 지금 받는 곡을 끊는 스위치입니다.
let running = false;
let controller: AbortController | null = null;

// 이미 저장한 곡의 id 모음입니다.
const savedIds = () => new Set(useLibraryStore.getState().offlineTracks.map((t) => t.id));

/** 저장 공간이 모자라 쓰지 못한 오류인지 봅니다(웹 QuotaExceededError, 앱의 ENOSPC 등). */
function failureOf(error: unknown): SaveFailure {
  const { name = '', message = '' } = (error ?? {}) as { name?: string; message?: string };
  return name === 'QuotaExceededError' || /quota|ENOSPC|no space|not enough space|disk full/i.test(message) ? 'storage' : 'network';
}

/**
 * 오프라인 저장할 수 있는 곡입니다. 내 FLAC은 이미 기기에 있어 스트리밍 곡만 저장합니다. 내 FLAC의 id 앞머리를 쓰는
 * 스트리밍 곡은 같은 이름의 내 FLAC 파일을 덮어쓰거나 지울 수 있어 저장하지 않습니다.
 */
export const canSaveOffline = (track: Track) => track.source === 'stream' && !track.id.startsWith(LOCAL_ID_PREFIX);

/** 저장할 수 있는 곡만 저장합니다. 이미 저장했거나 받을 차례를 기다리는 곡은 건너뜁니다. */
export function saveOffline(tracks: Track[]) {
  const saved = savedIds();
  const { queue, failed } = useOfflineSave.getState();
  const waiting = new Set(queue.map((t) => t.id));
  const fresh = tracks.filter((t) => canSaveOffline(t) && !saved.has(t.id) && !waiting.has(t.id));
  if (!fresh.length) return;
  // 다시 저장하는 곡은 실패 목록에서 지웁니다.
  const retried = new Set(fresh.map((t) => t.id));
  useOfflineSave.setState({ queue: [...queue, ...fresh], failed: failed.filter((f) => !retried.has(f.id)) });
  // 브라우저에 "저장한 파일을 지우지 말아 달라"고 요청하고, 받는 작업을 시작합니다.
  void keepStoredFiles();
  void work();
}

/** 저장을 멈춥니다. ids를 주면 그 곡만 빼고, 받는 중이던 곡은 받다 만 파일을 지웁니다. */
export function cancelOffline(ids?: string[]) {
  const drop = ids ? new Set(ids) : null;
  const { queue, current } = useOfflineSave.getState();
  // 받는 중인 곡(current)은 줄에 남겨 둡니다. 받는 작업이 끊긴 것을 알아채고 스스로 정리합니다.
  useOfflineSave.setState({ queue: drop ? queue.filter((t) => t.id === current || !drop.has(t.id)) : queue.filter((t) => t.id === current) });
  if (current && (!drop || drop.has(current))) controller?.abort();
}

/**
 * 파일을 지우고, 다 지운 곡은 지울 목록(fileTrash)에서 뺍니다. 재생 목록에 있는 곡은 재생이 끊기지 않게
 * 곡이 큐에서 빠질 때 지우고, 그 전에 앱을 끄거나 지우다 실패하면 앱을 다시 켤 때 지웁니다.
 */
async function deleteFiles(ids: string[], release: boolean) {
  const done = await Promise.all(ids.map((id) => deleteLocalFile(id, { release }).catch(() => false)));
  useLibraryStore.getState().clearFileTrash(ids.filter((_, i) => done[i]));
}

/** 저장한 곡을 지웁니다. 곡 정보를 먼저 빼 화면에서 바로 사라지고, 다음 재생부터는 스트리밍합니다. */
export async function removeOffline(ids: string[]) {
  cancelOffline(ids);
  useLibraryStore.getState().removeOfflineTracks(ids);
  await deleteFiles(ids, false);
}

/** 곡을 하나씩 받습니다. 한꺼번에 받으면 재생 중인 스트리밍이 끊길 수 있습니다. */
async function work() {
  // 이미 돌고 있으면 새로 시작하지 않습니다. 돌고 있는 작업이 줄의 다음 곡을 이어서 받습니다.
  if (running) return;
  running = true;
  try {
    // 줄의 맨 앞 곡을 받고, 끝나면 다시 맨 앞을 봅니다. 받는 사이에 줄이 바뀌어도(더하기·빼기) 따라갑니다.
    for (let track = useOfflineSave.getState().queue[0]; track; track = useOfflineSave.getState().queue[0]) {
      const job = new AbortController();
      controller = job;
      useOfflineSave.setState({ current: track.id });
      // 받는 곡의 파일은 곡 정보를 저장할 때까지 지울 목록에 둡니다. 받는 도중 앱이 꺼지면 곡 정보 없이 파일만
      // (Android는 반쯤 쓴 파일이) 남는데, 다음에 앱을 켤 때 지웁니다. 다 받으면 addOfflineTrack이 지울 목록에서 뺍니다.
      useLibraryStore.getState().trashFiles([track.id]);
      try {
        await downloadAudio(track.id, track.uri, job.signal);
        // 앨범 아트는 받지 못해도 곡은 들을 수 있습니다. 실패를 삼키고 넘어갑니다.
        if (track.artUri) await downloadArt(track.id, track.artUri, job.signal).catch(() => undefined);
        // 앱의 내려받기는 도중에 멈출 수 없어, 받은 뒤에 멈췄는지 봅니다.
        if (job.signal.aborted) throw new Error('cancelled');
        useLibraryStore.getState().addOfflineTrack(track);
        const art = await resolveArtUri(track.id).catch(() => undefined);
        if (art) useLibraryStore.getState().setLocalArt({ [track.id]: art });
      } catch (error) {
        // 사용자가 멈춘 것이 아니면 실패로 기록합니다. 어느 쪽이든 받다 만 파일은 남기지 않습니다.
        if (!job.signal.aborted) useOfflineSave.setState((s) => ({ failed: [...s.failed, { id: track.id, reason: failureOf(error) }] }));
        useLibraryStore.getState().trashFiles([track.id]);
        await deleteFiles([track.id], false);
      }
      // 끝난 곡을 줄에서 뺍니다.
      const done = track.id;
      useOfflineSave.setState((s) => ({ queue: s.queue.filter((t) => t.id !== done), current: null }));
    }
  } finally {
    running = false;
    controller = null;
  }
}

/**
 * 앱을 켤 때 부릅니다. 오프라인 저장한 곡의 앨범 아트 주소를 다시 구하고, 지우기를 미뤘거나 지우다 실패한 파일을 지웁니다.
 * 앱을 켤 때는 재생 중인 곡이 없어 바로 지워도 됩니다.
 */
export async function restoreOffline(): Promise<void> {
  const { offlineTracks, fileTrash, setLocalArt } = useLibraryStore.getState();
  const entries = await Promise.all(offlineTracks.map(async (t) => [t.id, await resolveArtUri(t.id).catch(() => undefined)] as const));
  setLocalArt(Object.fromEntries(entries.filter((e): e is readonly [string, string] => Boolean(e[1]))));
  // 그사이 다시 저장한 곡은 지울 목록에서 빠져 지우지 않습니다. 받는 중이거나 받을 차례인 곡도 새 파일일 수 있어
  // 지우지 않습니다. 받은 곡은 addOfflineTrack이 지울 목록에서 빼고, 받지 못한 곡은 저장 작업이 지웁니다.
  const queued = new Set(useOfflineSave.getState().queue.map((t) => t.id));
  const trash = fileTrash.filter((id) => !queued.has(id) && useLibraryStore.getState().fileTrash.includes(id));
  if (trash.length) await deleteFiles(trash, true);
}

export type OfflineStatus = {
  /** 목록에서 저장할 수 있는 곡(스트리밍 곡) 수입니다. 내 FLAC은 이미 기기에 있어 세지 않습니다. */
  total: number;
  saved: number;
  /** 받을 차례를 기다리거나 받는 중인 곡 수입니다. */
  saving: number;
  failed: number;
  /** 받지 못한 곡 중 기기 저장 공간이 모자랐던 곡이 있습니다. */
  storageFull: boolean;
  /** 아직 저장하지 않았고 받고 있지도 않은 곡입니다. */
  missing: Track[];
  /** 저장한 곡의 크기(바이트)입니다. */
  savedBytes: number;
  /** 남은 곡의 크기(바이트)입니다. */
  missingBytes: number;
};

/** 곡 목록의 오프라인 저장 상태입니다. 두 스토어(보관함, 진행 상태)를 구독해 화면이 쓸 숫자로 정리합니다. */
export function useOfflineStatus(tracks: Track[]): OfflineStatus {
  const offline = useLibraryStore((s) => s.offlineTracks);
  const queue = useOfflineSave((s) => s.queue);
  const failed = useOfflineSave((s) => s.failed);
  // 재료가 바뀔 때만 다시 계산합니다. id를 Set으로 만들어 곡마다 "저장했는지"를 빠르게 물어봅니다.
  return useMemo(() => {
    const saved = new Set(offline.map((t) => t.id));
    const waiting = new Set(queue.map((t) => t.id));
    const stream = tracks.filter(canSaveOffline);
    const inList = new Set(stream.map((t) => t.id));
    const failures = failed.filter((f) => inList.has(f.id) && !saved.has(f.id));
    const done = stream.filter((t) => saved.has(t.id));
    const missing = stream.filter((t) => !saved.has(t.id) && !waiting.has(t.id));
    return {
      total: stream.length,
      saved: done.length,
      saving: stream.filter((t) => waiting.has(t.id)).length,
      failed: failures.length,
      storageFull: failures.some((f) => f.reason === 'storage'),
      missing,
      savedBytes: totalFileSize(done),
      missingBytes: totalFileSize(missing),
    };
  }, [tracks, offline, queue, failed]);
}
