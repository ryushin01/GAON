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
