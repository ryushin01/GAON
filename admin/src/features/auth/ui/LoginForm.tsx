import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRef, useState, type FormEvent } from 'react';
import { z } from 'zod';

import { SESSION_KEY } from '@admin/entities/session';
import { getRepository } from '@admin/shared/api';
import { navigate } from '@admin/shared/lib';
import { TextField, focusFirstInvalid } from '@admin/shared/ui';

const loginSchema = z.object({
  email: z.email('이메일 주소 형식으로 입력해 주세요.'),
  password: z.string().min(1, '비밀번호를 입력해 주세요.'),
});

/** 운영 어드민 로그인(Supabase 이메일·비밀번호). 관리자로 등록된 계정만 들어옵니다. */
export function LoginForm() {
  const client = useQueryClient();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const login = useMutation({
    mutationFn: async (credentials: z.infer<typeof loginSchema>) => (await getRepository()).signIn(credentials),
    onSuccess: (session) => {
      client.setQueryData(SESSION_KEY, session);
      navigate('dashboard');
    },
  });
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const parsed = loginSchema.safeParse({ email: String(data.get('email') ?? ''), password: String(data.get('password') ?? '') });
    if (!parsed.success) {
      const next: { email?: string; password?: string } = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === 'email' || key === 'password') && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      requestAnimationFrame(() => focusFirstInvalid(form.current));
      return;
    }
    setErrors({});
    login.mutate(parsed.data);
  };
  return (
    <form ref={form} className="login" onSubmit={submit} noValidate>
      <div className="form-grid">
        <TextField label="이메일" name="email" type="email" autoComplete="username" error={errors.email} className="wide" />
        <TextField label="비밀번호" name="password" type="password" autoComplete="current-password" error={errors.password} className="wide" />
      </div>
      <p className="status-line" role="alert">
        {login.error instanceof Error ? login.error.message : ''}
      </p>
      <div className="form-actions">
        <button type="submit" className="solid-button" disabled={login.isPending}>
          로그인
        </button>
      </div>
    </form>
  );
}
