// 운영 어드민의 로그인 폼입니다.

import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { FormEvent } from 'react';
import { z } from 'zod';

import { SESSION_KEY } from '@admin/entities/session';
import { getRepository } from '@admin/shared/api';
import { errorsOf, navigate, text } from '@admin/shared/lib';
import { TextField, useFormErrors } from '@admin/shared/ui';

// zod 스키마: 입력값의 모양과 오류 문구를 한곳에 적습니다. 폼에서 온 값은 바깥 입력이라 쓰기 전에 검사합니다.
const loginSchema = z.object({
  email: z.email('이메일 주소 형식으로 입력해 주세요.'),
  password: z.string().min(1, '비밀번호를 입력해 주세요.'),
});

/** 운영 어드민 로그인(Supabase 이메일·비밀번호). 관리자로 등록된 계정만 들어옵니다. */
export function LoginForm() {
  const client = useQueryClient();
  // 칸별 오류와 "첫 오류 칸으로 초점 옮기기"를 맡는 공용 훅입니다. 카탈로그의 폼들도 같은 훅을 씁니다.
  const { form, errors, fail, clear } = useFormErrors();
  const login = useMutation({
    // `z.infer<typeof 스키마>`는 스키마에서 타입을 뽑아냅니다. 타입과 검사 규칙을 따로 적지 않아도 됩니다.
    mutationFn: async (credentials: z.infer<typeof loginSchema>) => (await getRepository()).signIn(credentials),
    onSuccess: (session) => {
      client.setQueryData(SESSION_KEY, session);
      navigate('dashboard');
    },
  });
  const submit = (event: FormEvent<HTMLFormElement>) => {
    // 폼의 기본 동작(페이지를 새로 받으며 보내기)을 막고 직접 처리합니다.
    event.preventDefault();
    // FormData는 폼의 칸 값을 name으로 꺼내 줍니다. 칸마다 상태(useState)를 두지 않아도 됩니다(비제어 입력).
    const data = new FormData(event.currentTarget);
    const parsed = loginSchema.safeParse({ email: text(data, 'email'), password: String(data.get('password') ?? '') });
    // 검사에 걸리면 칸마다 첫 오류를 보여 주고 첫 오류 칸으로 초점을 옮깁니다.
    if (!parsed.success) {
      fail(errorsOf(parsed.error));
      return;
    }
    clear();
    login.mutate(parsed.data);
  };
  return (
    // noValidate로 브라우저의 기본 검사 말풍선을 끄고, 우리 문구와 방식으로 오류를 알립니다.
    <form ref={form} className="login" onSubmit={submit} noValidate>
      <div className="form-grid">
        <TextField label="이메일" name="email" type="email" autoComplete="username" error={errors.email} className="wide" />
        <TextField label="비밀번호" name="password" type="password" autoComplete="current-password" error={errors.password} className="wide" />
      </div>
      {/* 서버가 거절한 까닭(비밀번호 틀림, 관리자 아님)을 바로 알립니다. 영역은 처음부터 있고 글만 바뀝니다. */}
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
