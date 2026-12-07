// 폼의 입력칸(글자, 여러 줄, 고르기)입니다. 레이블·도움말·오류를 입력칸과 이어 주는 일을 한곳에서 합니다.

import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';

// 세 입력칸이 함께 받는 속성입니다.
type Common = { label: string; hint?: ReactNode; error?: string; className?: string };

/** 레이블·도움말·오류를 입력칸에 이어 줍니다. 오류가 있을 때만 aria-invalid를 붙입니다. useId가 칸마다 겹치지 않는 id를 만들어 줍니다. */
function useFieldIds(hint: unknown, error: unknown) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  // 있는 것만 골라 빈칸으로 이어 붙입니다. 둘 다 없으면 속성을 달지 않도록 undefined로 둡니다.
  const describedBy = [hint ? hintId : '', error ? errorId : ''].filter(Boolean).join(' ') || undefined;
  return { id, hintId, errorId, describedBy };
}

// 도움말과 오류 문구입니다. 입력칸의 aria-describedby가 이 id들을 가리킵니다.
function Messages({ hint, hintId, error, errorId }: { hint?: ReactNode; hintId: string; error?: string; errorId: string }) {
  return (
    <>
      {hint ? (
        <p className="field-hint" id={hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field-error" id={errorId}>
          {error}
        </p>
      ) : null}
    </>
  );
}

// 한 줄 입력칸입니다. `Common & InputHTMLAttributes<…>`로 input이 받는 속성(name, type, required…)을 그대로 받습니다.
export function TextField({ label, hint, error, className = '', ...input }: Common & InputHTMLAttributes<HTMLInputElement>) {
  const ids = useFieldIds(hint, error);
  return (
    <div className={`field ${className}`.trim()}>
      {/* label의 htmlFor와 input의 id를 맞추면, 레이블을 눌러도 입력칸에 초점이 가고 화면 낭독기가 이름으로 읽습니다. */}
      <label htmlFor={ids.id}>{label}</label>
      <input id={ids.id} aria-invalid={error ? true : undefined} aria-describedby={ids.describedBy} aria-errormessage={error ? ids.errorId : undefined} {...input} />
      <Messages hint={hint} hintId={ids.hintId} error={error} errorId={ids.errorId} />
    </div>
  );
}

// 여러 줄 입력칸입니다.
export function TextArea({ label, hint, error, className = '', ...input }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const ids = useFieldIds(hint, error);
  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={ids.id}>{label}</label>
      <textarea id={ids.id} aria-invalid={error ? true : undefined} aria-describedby={ids.describedBy} aria-errormessage={error ? ids.errorId : undefined} {...input} />
      <Messages hint={hint} hintId={ids.hintId} error={error} errorId={ids.errorId} />
    </div>
  );
}

// 고르기 칸입니다. 선택지(option)는 children으로 받습니다.
export function SelectField({ label, hint, error, className = '', children, ...input }: Common & SelectHTMLAttributes<HTMLSelectElement>) {
  const ids = useFieldIds(hint, error);
  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={ids.id}>{label}</label>
      <select id={ids.id} aria-invalid={error ? true : undefined} aria-describedby={ids.describedBy} aria-errormessage={error ? ids.errorId : undefined} {...input}>
        {children}
      </select>
      <Messages hint={hint} hintId={ids.hintId} error={error} errorId={ids.errorId} />
    </div>
  );
}

/** 폼을 보낼 때 오류가 난 첫 칸으로 초점을 옮깁니다. */
export function focusFirstInvalid(form: HTMLFormElement | null) {
  const target = form?.querySelector<HTMLElement>('[aria-invalid="true"]');
  target?.focus();
}
