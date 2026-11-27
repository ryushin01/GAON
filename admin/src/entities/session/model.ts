import { useQuery } from '@tanstack/react-query';

import { getRepository } from '@admin/shared/api';

export const SESSION_KEY = ['session'] as const;

/** 지금 들어와 있는 관리자입니다. 없으면 null입니다. */
export function useSession() {
  return useQuery({
    queryKey: SESSION_KEY,
    queryFn: async () => (await getRepository()).getSession(),
    staleTime: Infinity,
  });
}
