import { useMutation, useQueryClient } from '@tanstack/react-query';

import { SESSION_KEY } from '@admin/entities/session';
import { getRepository } from '@admin/shared/api';
import { navigate } from '@admin/shared/lib';
import { announce } from '@admin/shared/ui';

/** 공개 데모 입장 단추입니다. 로그인 없이 관리자 화면을 둘러봅니다. */
export function DemoEntry() {
  const client = useQueryClient();
  const enter = useMutation({
    mutationFn: async () => (await getRepository()).signIn(),
    onSuccess: (session) => {
      client.setQueryData(SESSION_KEY, session);
      announce('데모 관리자로 들어왔습니다.');
      navigate('dashboard');
    },
  });
  return (
    <button type="button" className="orbit-button" onClick={() => enter.mutate()} disabled={enter.isPending}>
      <span className="orbit-icon" aria-hidden="true">
        <svg width="14" height="16" viewBox="0 0 14 16" focusable="false">
          <path d="M1 1l12 7-12 7z" fill="currentColor" />
        </svg>
      </span>
      관리자로 둘러보기
    </button>
  );
}
