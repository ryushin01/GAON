import { useRef, useState } from 'react';

import { focusFirstInvalid } from './Field';

export function useFormErrors() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fail = (next: Record<string, string>) => {
    setErrors(next);
    requestAnimationFrame(() => focusFirstInvalid(form.current));
  };
  const clear = () => setErrors({});
  return { form, errors, fail, clear };
}
