import { useRef, useState, type FormEvent } from 'react';
import { z } from 'zod';

import { artistSchema, getRepository, type Artist } from '@admin/shared/api';
import { TextField, focusFirstInvalid } from '@admin/shared/ui';

import { errorsOf, text } from '../model/formErrors';
import { useSave } from '../model/useSave';

type Props = { artist?: Artist; existingNames: string[]; onDone: () => void };

/** 가수 추가·수정 폼입니다. 이름을 바꾸면 앨범·곡에 적힌 이름도 함께 바뀝니다. */
export function ArtistForm({ artist, existingNames, onDone }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const save = useSave(
    async (value: Artist) => (await getRepository()).saveArtist(value, artist?.name),
    (value) => `가수 ${value.name}을(를) 저장했습니다.`,
  );
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const parsed = artistSchema
      .extend({
        name: z
          .string()
          .trim()
          .min(1, '가수 이름을 입력해 주세요.')
          .refine((value) => value === artist?.name || !existingNames.includes(value), '이미 있는 가수 이름입니다.'),
      })
      .safeParse({ ...(artist ?? {}), name: text(data, 'name'), role: text(data, 'role') });
    if (!parsed.success) {
      setErrors(errorsOf(parsed.error));
      requestAnimationFrame(() => focusFirstInvalid(form.current));
      return;
    }
    setErrors({});
    save.mutate(parsed.data, { onSuccess: onDone });
  };
  return (
    <form ref={form} onSubmit={submit} noValidate>
      <div className="form-grid">
        <TextField label="가수 이름" name="name" required defaultValue={artist?.name} error={errors.name} />
        <TextField label="소개" name="role" hint="예: 싱어송라이터, 밴드" defaultValue={artist?.role} />
      </div>
      <div className="form-actions">
        <button type="button" className="ghost-button" onClick={onDone}>
          취소
        </button>
        <button type="submit" className="solid-button" disabled={save.isPending}>
          저장
        </button>
      </div>
    </form>
  );
}
