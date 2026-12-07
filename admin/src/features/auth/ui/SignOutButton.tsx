// 나가기 단추입니다.

import { useQueryClient } from '@tanstack/react-query';

import { SESSION_KEY } from '@admin/entities/session';
import { getRepository } from '@admin/shared/api';
import { navigate } from '@admin/shared/lib';

export function SignOutButton() {
  const client = useQueryClient();
  return (
    <button
      type="button"
      className="line-button"
      data-tone="muted"
      // 저장소에서 나간 뒤 캐시의 세션을 비우고 입장 화면으로 갑니다.
      onClick={async () => {
        await (await getRepository()).signOut();
        client.setQueryData(SESSION_KEY, null);
        navigate('');
      }}
    >
      나가기
    </button>
  );
}
