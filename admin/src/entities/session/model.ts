// 지금 들어와 있는 관리자를 읽는 훅입니다.

import { useQuery } from '@tanstack/react-query';

import { getRepository } from '@admin/shared/api';

// 세션의 쿼리 키입니다. 로그인·로그아웃 때 이 키의 값을 직접 바꿉니다.
export const SESSION_KEY = ['session'] as const;

/** 지금 들어와 있는 관리자입니다. 없으면 null입니다. staleTime을 무한으로 두어, 로그인·로그아웃으로 직접 바꿀 때 말고는 다시 묻지 않습니다. */
export function useSession() {
  return useQuery({
    queryKey: SESSION_KEY,
    queryFn: async () => (await getRepository()).getSession(),
    staleTime: Infinity,
  });
}
