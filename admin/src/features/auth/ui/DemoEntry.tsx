// 공개 데모의 입장 단추입니다.

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { SESSION_KEY } from '@admin/entities/session';
import { getRepository } from '@admin/shared/api';
import { navigate } from '@admin/shared/lib';
import { announce } from '@admin/shared/ui';

/** 공개 데모 입장 단추입니다. 로그인 없이 관리자 화면을 둘러봅니다. */
export function DemoEntry() {
  const client = useQueryClient();
  // useMutation은 "바꾸는 요청"을 다룹니다. 진행 중인지(isPending)와 성공·실패 뒤에 할 일을 한곳에 적습니다.
  const enter = useMutation({
    mutationFn: async () => (await getRepository()).signIn(),
    onSuccess: (session) => {
      // 받은 세션을 캐시에 바로 넣어, 화면이 다시 묻지 않고 "들어왔다"고 알게 합니다.
      client.setQueryData(SESSION_KEY, session);
      announce('데모 관리자로 들어왔습니다.');
      navigate('dashboard');
    },
  });
  return (
    // 폼 안에 놓여도 폼을 보내지 않도록 type="button"을 적습니다. 진행 중에는 다시 누르지 못하게 끕니다.
    <button type="button" className="orbit-button" onClick={() => enter.mutate()} disabled={enter.isPending}>
      {/* 세모 아이콘은 꾸밈이라 숨깁니다. 단추의 이름은 글자("관리자로 둘러보기")에서 나옵니다. */}
      <span className="orbit-icon" aria-hidden="true">
        <svg width="14" height="16" viewBox="0 0 14 16" focusable="false">
          <path d="M1 1l12 7-12 7z" fill="currentColor" />
        </svg>
      </span>
      관리자로 둘러보기
    </button>
  );
}
