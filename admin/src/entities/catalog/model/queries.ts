// 카탈로그 데이터를 읽는 훅입니다. 화면은 저장소(데모·Supabase)를 직접 부르지 않고 이 훅을 씁니다.

import { useQuery } from '@tanstack/react-query';

import { getRepository } from '@admin/shared/api';

// TanStack Query의 키입니다. 같은 키를 쓰는 화면은 한 번 받은 데이터를 나눠 쓰고, 저장한 뒤 이 키로 "다시 받아라"고 알립니다.
// 모두 'catalog'로 시작하게 해 두어 ['catalog']만으로 넷을 한꺼번에 무효로 만들 수 있습니다.
export const CATALOG_KEYS = {
  draft: ['catalog', 'draft'] as const,
  chart: ['catalog', 'chart'] as const,
  publications: ['catalog', 'publications'] as const,
  lastPublished: ['catalog', 'last-published'] as const,
};

// 편집 중인 카탈로그(가수·앨범·곡, 숨김 여부 포함)입니다.
export function useCatalogDraft() {
  return useQuery({ queryKey: CATALOG_KEYS.draft, queryFn: async () => (await getRepository()).getCatalog() });
}

// TOP 100 순서(곡 id 목록)입니다.
export function useChart() {
  return useQuery({ queryKey: CATALOG_KEYS.chart, queryFn: async () => (await getRepository()).getChart() });
}

// 게시 기록입니다(최근 20개).
export function usePublications() {
  return useQuery({ queryKey: CATALOG_KEYS.publications, queryFn: async () => (await getRepository()).getPublications() });
}

// 마지막으로 게시한 카탈로그입니다. 게시 화면이 "무엇이 바뀌었는지" 견주는 데 씁니다.
export function useLastPublished() {
  return useQuery({ queryKey: CATALOG_KEYS.lastPublished, queryFn: async () => (await getRepository()).getLastPublished() });
}
