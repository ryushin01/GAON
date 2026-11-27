import { useQuery } from '@tanstack/react-query';

import { getRepository } from '@admin/shared/api';

export const MEMBERS_KEY = ['members'] as const;

export function useMembers() {
  return useQuery({ queryKey: MEMBERS_KEY, queryFn: async () => (await getRepository()).getMembers() });
}
