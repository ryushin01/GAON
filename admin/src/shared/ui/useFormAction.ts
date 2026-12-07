// 폼을 보내는 흐름(검사 → 오류 표시 → 저장)을 React의 useActionState로 다루는 훅입니다.
// 로그인 폼과 카탈로그의 폼 세 개가 같은 흐름을 써서 한곳에 모았습니다.

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from 'react';

import { focusFirstInvalid } from './Field';

/** 칸 이름 → 오류 문구입니다. */
export type FieldErrors = Record<string, string>;

// "오류 없음"을 나타내는 하나뿐인 빈 객체입니다. 늘 같은 객체라 `errors !== NO_ERRORS`로 오류가 있는지 가릴 수 있습니다.
const NO_ERRORS: FieldErrors = {};

/**
 * run은 폼의 값(FormData)을 받아 검사하고 저장하는 함수입니다. 검사에 걸리면 칸별 오류를 돌려주고, 잘 끝나면 아무것도 돌려주지 않습니다.
 * 돌려주는 것: form(폼에 다는 ref), errors(칸별 오류), pending(보내는 중인지), onSubmit(폼의 onSubmit에 다는 함수).
 */
export function useFormAction(run: (data: FormData) => Promise<FieldErrors | void> | FieldErrors | void) {
  // 폼 요소를 가리키는 ref입니다. `<form ref={form}>`으로 답니다.
  const form = useRef<HTMLFormElement>(null);
  // useActionState(액션, 처음 상태)는 [상태, 액션을 부르는 함수, 진행 중인지]를 돌려줍니다.
  // 액션이 돌려준 값이 다음 상태가 되므로 "오류"를 따로 useState로 두지 않아도 되고,
  // 액션이 도는 동안 pending이 true라 "저장 중" 상태도 따로 두지 않습니다. 첫 인자(이전 상태)는 쓰지 않아 _로 받습니다.
  const [errors, dispatch, pending] = useActionState(async (_: FieldErrors, data: FormData) => (await run(data)) ?? NO_ERRORS, NO_ERRORS);
  // 오류가 화면에 그려진 뒤(aria-invalid가 붙은 뒤) 첫 오류 칸으로 초점을 옮깁니다.
  // 보낼 때마다 새 객체가 오므로 같은 오류로 다시 걸려도 초점이 다시 갑니다.
  useEffect(() => {
    if (errors !== NO_ERRORS) focusFirstInvalid(form.current);
  }, [errors]);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    // 페이지를 새로 받으며 보내는 기본 동작을 막고, 폼의 값을 FormData로 꺼냅니다.
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    // 액션은 전환(startTransition) 안에서 불러야 pending이 켜집니다.
    // `<form action={dispatch}>`로도 걸 수 있지만, 그러면 React가 액션이 끝난 뒤 폼을 비워
    // 검사에 걸렸을 때 적어 둔 값이 사라집니다. 그래서 onSubmit에서 직접 부릅니다.
    startTransition(() => dispatch(data));
  };
  return { form, errors, pending, onSubmit };
}
