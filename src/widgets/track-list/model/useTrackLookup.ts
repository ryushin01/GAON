// 곡 id로 곡 정보를 찾아 주는 훅입니다. 보관함은 id만 갖고 있어, 화면에 그리려면 정보를 찾아야 합니다.

import { useCallback, useMemo } from 'react';

import { useLocalTracks, useOfflineTracks } from '@/entities/library';
import { useCatalog, type Track } from '@/entities/music';

/**
 * 카탈로그 곡과 로컬 곡을 id로 찾습니다. 지워진 곡은 건너뜁니다.
 * 카탈로그를 받지 못하면(인터넷 없음) 오프라인 저장한 곡의 정보로 찾아, 저장한 곡은 보관함에 그대로 보입니다.
 */
export function useTrackLookup() {
  const { data: catalog } = useCatalog();
  const local = useLocalTracks();
  const offline = useOfflineTracks();
  // 배열을 id → 곡 Map으로 바꿔 둡니다. 재료가 바뀔 때만 다시 만듭니다(useMemo).
  const localById = useMemo(() => new Map(local.map((t) => [t.id, t])), [local]);
  const offlineById = useMemo(() => new Map(offline.map((t) => [t.id, t])), [offline]);
  // 내 FLAC → 카탈로그 → 오프라인 저장 순으로 찾습니다. `??`는 앞이 없을 때만 다음으로 넘어갑니다.
  // useCallback은 재료가 그대로면 같은 함수를 돌려줘, 이 함수를 의존성으로 쓰는 쪽이 헛되이 다시 계산하지 않게 합니다.
  const find = useCallback(
    (id: string) => localById.get(id) ?? catalog?.tracksById.get(id) ?? offlineById.get(id),
    [catalog, localById, offlineById],
  );
  // id 목록을 곡 목록으로 바꾸고, 찾지 못한 것(undefined)은 걸러 냅니다.
  const resolve = useCallback(
    (ids: string[]) => ids.map(find).filter((t): t is Track => Boolean(t)),
    [find],
  );
  return { find, resolve };
}
