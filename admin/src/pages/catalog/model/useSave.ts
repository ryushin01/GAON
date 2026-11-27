import { useMutation, useQueryClient } from '@tanstack/react-query';

import { CATALOG_KEYS } from '@admin/entities/catalog';
import { announce } from '@admin/shared/ui';

/** 저장한 뒤 카탈로그를 다시 읽고 결과를 알립니다. */
export function useSave<T>(save: (value: T) => Promise<void>, done: (value: T) => string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: save,
    onSuccess: async (_, value) => {
      await client.invalidateQueries({ queryKey: CATALOG_KEYS.draft });
      announce(done(value));
    },
    onError: (error) => announce(error instanceof Error ? error.message : '저장하지 못했습니다.', 'alert'),
  });
}
