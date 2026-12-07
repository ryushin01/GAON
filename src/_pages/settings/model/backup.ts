// 보관함 백업(내보내기·가져오기)의 데이터 처리입니다. 파일을 고르고 저장하는 일은 ui/BackupSection.tsx가 합니다.

import { useLibraryStore } from '@/entities/library';
import { mergeLibraries, parseSnapshot, type LibrarySnapshot } from '@/features/sync-library';

// 파일이 GAON 보관함인지 알아보는 표시입니다.
const KIND = 'gaon-library';

/** 가져오기의 결과입니다. 성공하면 합친 뒤의 좋아요·플레이리스트 수, 실패하면 사용자에게 보여 줄 까닭입니다. */
export type ImportResult = { ok: true; liked: number; playlists: number } | { ok: false; message: string };

// 이 기기의 보관함에서 다른 기기와 맞추는 부분만 꺼냅니다(동기화가 서버에 올리는 것과 같은 모양).
// 내 FLAC과 오프라인 저장 곡은 이 기기의 파일이라 넣지 않습니다.
function snapshot(): LibrarySnapshot {
  const { likedIds, likedAt, unlikedAt, recentIds, playlists, deletedPlaylistAt } = useLibraryStore.getState();
  return { likedIds, likedAt, unlikedAt, recentIds, playlists, deletedPlaylistAt };
}

/** 보관함을 파일에 적을 글(JSON)로 만듭니다. now는 테스트에서 시각을 고정하려고 받습니다. */
export function exportLibrary(now = new Date()): string {
  // JSON.stringify의 셋째 인자 2는 들여쓰기 칸 수입니다. 사람이 열어 봐도 읽을 수 있게 합니다.
  return JSON.stringify({ kind: KIND, version: 1, exportedAt: now.toISOString(), library: snapshot() }, null, 2);
}

/** 내보낸 파일의 이름입니다. 예: gaon-library-2026-12-08.json */
export const exportFileName = (now = new Date()) => `gaon-library-${now.toISOString().slice(0, 10)}.json`;

/**
 * 파일의 글을 읽어 지금 보관함에 합칩니다. 덮어쓰지 않고 동기화와 같은 규칙(mergeLibraries)으로 합치므로,
 * 지금 기기에만 있는 좋아요·플레이리스트는 그대로 남습니다.
 */
export function importLibrary(text: string): ImportResult {
  // 파일은 바깥에서 온 입력이라 무엇이 들어 있을지 모릅니다. unknown으로 받아 하나씩 확인합니다.
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, message: '파일을 읽지 못했습니다. 내보내기로 만든 파일을 골라 주세요.' };
  }
  // 객체이고 표시(kind)가 맞는지 확인한 뒤, 보관함 부분을 동기화와 같은 검사(parseSnapshot)에 넘깁니다.
  const library = typeof data === 'object' && data !== null && 'kind' in data && data.kind === KIND && 'library' in data ? parseSnapshot(data.library) : null;
  if (!library) return { ok: false, message: 'GAON 보관함 파일이 아닙니다. 내보내기로 만든 파일을 골라 주세요.' };
  const merged = mergeLibraries(snapshot(), library);
  // 스토어에 넣으면 화면이 바로 바뀌고, 로그인해 있으면 동기화가 바뀐 것을 알아채 서버에도 올립니다.
  useLibraryStore.setState(merged);
  return { ok: true, liked: merged.likedIds.length, playlists: merged.playlists.length };
}
