// 내 FLAC의 장르로 골라 넣을 수 있는 목록입니다.

import { useMemo } from 'react';

import { useLibraryStore } from '@/entities/library';
import { genresOf, useCatalog } from '@/entities/music';

/** 카탈로그의 장르에, 내 FLAC에 직접 적어 둔 장르를 더합니다. 카탈로그를 받지 못했으면 내 FLAC의 장르만 나옵니다. */
export function useGenreOptions(): string[] {
  const { data: catalog } = useCatalog();
  const localTracks = useLibraryStore((s) => s.localTracks);
  return useMemo(() => genresOf([...(catalog?.tracks ?? []), ...localTracks]), [catalog, localTracks]);
}
