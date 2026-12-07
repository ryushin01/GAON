// 폼의 칸별 오류를 다루는 훅입니다. 로그인 폼과 카탈로그의 폼 세 개가 같은 흐름을 써서 한곳에 모았습니다.

import { useRef, useState } from 'react';

import { focusFirstInvalid } from './Field';

export function useFormErrors() {
  // 폼 요소를 가리키는 ref입니다. `<form ref={form}>`으로 답니다.
  const form = useRef<HTMLFormElement>(null);
  // 칸 이름 → 오류 문구입니다.
  const [errors, setErrors] = useState<Record<string, string>>({});
  // 오류를 보여 주고 첫 오류 칸으로 초점을 옮깁니다.
  // 상태를 바꾼 직후에는 아직 화면에 aria-invalid가 없으므로, 다음 프레임(requestAnimationFrame)에 찾습니다.
  const fail = (next: Record<string, string>) => {
    setErrors(next);
    requestAnimationFrame(() => focusFirstInvalid(form.current));
  };
  // 검사를 통과하면 오류를 지웁니다.
  const clear = () => setErrors({});
  return { form, errors, fail, clear };
}
