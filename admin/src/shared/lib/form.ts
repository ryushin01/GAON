// 폼 처리에 쓰는 도우미입니다. 로그인 폼과 카탈로그 폼들이 함께 씁니다.

import type { z } from 'zod';

/** zod 오류를 칸 이름별 첫 메시지로 바꿉니다. 한 칸에 오류가 여럿이면 처음 것만 보여 줍니다(`??=`는 비어 있을 때만 넣음). */
export function errorsOf(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    errors[key] ??= issue.message;
  }
  return errors;
}

/** 폼에서 name의 값을 글자로 꺼내 앞뒤 빈칸을 뗍니다. 값이 없으면 빈 글자입니다. */
export const text = (data: FormData, name: string) => String(data.get(name) ?? '').trim();
