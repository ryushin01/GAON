// 사용자 목록을 읽는 훅입니다.

import { useQuery } from '@tanstack/react-query';

import { getRepository } from '@admin/shared/api';

// 사용자 목록의 쿼리 키입니다.
export const MEMBERS_KEY = ['members'] as const;

export function useMembers() {
  return useQuery({ queryKey: MEMBERS_KEY, queryFn: async () => (await getRepository()).getMembers() });
}
