// 카탈로그를 저장하는 요청의 공통 틀입니다. 폼 세 개와 숨김 단추가 함께 씁니다.

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { CATALOG_KEYS } from '@admin/entities/catalog';
import { announce } from '@admin/shared/ui';

/**
 * 저장한 뒤 카탈로그를 다시 읽고 결과를 알립니다.
 * save는 실제로 저장하는 함수, done은 성공했을 때 알릴 글을 만드는 함수입니다. `<T>`는 저장할 값의 타입을 부르는 쪽이 정하게 합니다.
 */
export function useSave<T>(save: (value: T) => Promise<void>, done: (value: T) => string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: save,
    // 저장에 성공하면 편집 중인 카탈로그를 "낡았다"고 표시해 다시 받고, 화면 낭독기와 토스트로 알립니다.
    onSuccess: async (_, value) => {
      await client.invalidateQueries({ queryKey: CATALOG_KEYS.draft });
      announce(done(value));
    },
    // 실패는 alert로 알려 화면 낭독기가 바로 읽게 합니다.
    onError: (error) => announce(error instanceof Error ? error.message : '저장하지 못했습니다.', 'alert'),
  });
}
