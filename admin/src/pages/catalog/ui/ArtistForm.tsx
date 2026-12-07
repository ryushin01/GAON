// 가수 추가·수정 폼입니다. 세 폼 가운데 가장 짧으니, 폼의 흐름은 이 파일로 익히면 됩니다(검사 → 오류 표시 → 저장).

import type { FormEvent } from 'react';
import { z } from 'zod';

import { artistSchema, getRepository, type Artist } from '@admin/shared/api';
import { errorsOf, text } from '@admin/shared/lib';
import { TextField, useFormErrors } from '@admin/shared/ui';

import { useSave } from '../model/useSave';

// artist가 있으면 수정, 없으면 추가입니다. existingNames는 이름이 겹치는지 확인하는 데 씁니다.
type Props = { artist?: Artist; existingNames: string[]; onDone: () => void };

/** 가수 추가·수정 폼입니다. 이름을 바꾸면 앨범·곡에 적힌 이름도 함께 바뀝니다. */
export function ArtistForm({ artist, existingNames, onDone }: Props) {
  // 칸별 오류와 첫 오류 칸으로 초점 옮기기를 맡는 공용 훅입니다.
  const { form, errors, fail, clear } = useFormErrors();
  // 저장 요청입니다. 이름을 바꾸는 경우를 위해 원래 이름을 함께 넘깁니다.
  const save = useSave(
    async (value: Artist) => (await getRepository()).saveArtist(value, artist?.name),
    (value) => `가수 ${value.name}을(를) 저장했습니다.`,
  );
  const submit = (event: FormEvent<HTMLFormElement>) => {
    // 페이지를 새로 받으며 보내는 기본 동작을 막고, 폼의 값을 FormData로 꺼냅니다.
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    // 공용 스키마에 이 폼만의 규칙(오류 문구, 이름 겹침 검사)을 덧붙여 검사합니다.
    // extend는 스키마의 일부 필드를 바꾼 새 스키마를 만들고, refine은 직접 쓴 조건을 더합니다.
    // safeParse는 오류를 던지지 않고 성공 여부와 결과를 돌려줍니다.
    const parsed = artistSchema
      .extend({
        name: z
          .string()
          .trim()
          .min(1, '가수 이름을 입력해 주세요.')
          .refine((value) => value === artist?.name || !existingNames.includes(value), '이미 있는 가수 이름입니다.'),
      })
      .safeParse({ ...(artist ?? {}), name: text(data, 'name'), role: text(data, 'role') });
    // 걸리면 오류를 보여 주고 여기서 끝냅니다.
    if (!parsed.success) {
      fail(errorsOf(parsed.error));
      return;
    }
    clear();
    // 통과하면 저장하고, 성공하면 창을 닫습니다. parsed.data는 검사를 통과해 타입이 확정된 값입니다.
    save.mutate(parsed.data, { onSuccess: onDone });
  };
  return (
    // noValidate로 브라우저의 기본 검사 말풍선을 끄고 우리 문구를 씁니다.
    <form ref={form} onSubmit={submit} noValidate>
      <div className="form-grid">
        {/* defaultValue는 처음 값만 정하고 그 뒤로는 브라우저가 값을 쥡니다(비제어 입력). 보낼 때 FormData로 읽습니다. */}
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
