import type { z } from 'zod';

/** zod 오류를 칸 이름별 첫 메시지로 바꿉니다. */
export function errorsOf(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    errors[key] ??= issue.message;
  }
  return errors;
}

export const text = (data: FormData, name: string) => String(data.get(name) ?? '').trim();
