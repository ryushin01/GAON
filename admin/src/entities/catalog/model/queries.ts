import { useQuery } from '@tanstack/react-query';

import { getRepository } from '@admin/shared/api';

export const CATALOG_KEYS = {
  draft: ['catalog', 'draft'] as const,
  chart: ['catalog', 'chart'] as const,
  publications: ['catalog', 'publications'] as const,
  lastPublished: ['catalog', 'last-published'] as const,
};

export function useCatalogDraft() {
  return useQuery({ queryKey: CATALOG_KEYS.draft, queryFn: async () => (await getRepository()).getCatalog() });
}

export function useChart() {
  return useQuery({ queryKey: CATALOG_KEYS.chart, queryFn: async () => (await getRepository()).getChart() });
}

export function usePublications() {
  return useQuery({ queryKey: CATALOG_KEYS.publications, queryFn: async () => (await getRepository()).getPublications() });
}

export function useLastPublished() {
  return useQuery({ queryKey: CATALOG_KEYS.lastPublished, queryFn: async () => (await getRepository()).getLastPublished() });
}
