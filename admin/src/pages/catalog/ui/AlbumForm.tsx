// 앨범 추가·수정 폼입니다. 흐름은 ArtistForm과 같습니다.

import type { FormEvent } from 'react';
import { z } from 'zod';

import { albumSchema, getRepository, type Album } from '@admin/shared/api';
import { errorsOf, splitList, text } from '@admin/shared/lib';
import { TextField, useFormErrors } from '@admin/shared/ui';

import { useSave } from '../model/useSave';

// artPaths는 고를 수 있는 앨범 아트 경로입니다(이미 올라가 있는 그림).
type Props = { album?: Album; existingIds: string[]; artPaths: string[]; onDone: () => void };

/** 앨범 추가·수정 폼입니다. 그림은 공개 미디어에 이미 있는 앨범 아트에서 고릅니다. */
export function AlbumForm({ album, existingIds, artPaths, onDone }: Props) {
  const { form, errors, fail, clear } = useFormErrors();
  const save = useSave(async (value: Album) => (await getRepository()).saveAlbum(value), (value) => `「${value.title}」 앨범을 저장했습니다.`);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    // 수정할 때는 id를 바꿀 수 없어 원래 id를 쓰고, 추가할 때만 입력값을 씁니다.
    const id = album?.id ?? text(data, 'id');
    // 공용 스키마에 이 폼의 규칙을 덧붙입니다: id 모양과 겹침, 제목·가수 필수, 발매일 모양, 목록에 있는 그림인지.
    const parsed = albumSchema
      .extend({
        id: z
          .string()
          .regex(/^[a-z0-9-]+$/, '영문 소문자·숫자·붙임표(-)로 적어 주세요.')
          .refine((value) => Boolean(album) || !existingIds.includes(value), '이미 있는 앨범 ID입니다.'),
        title: z.string().trim().min(1, '앨범 제목을 입력해 주세요.'),
        artists: z.array(z.string()).min(1, '가수를 한 명 이상 적어 주세요.'),
        released: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, '발매일을 날짜로 골라 주세요.'),
        artPath: z.string().refine((value) => artPaths.includes(value), '목록에 있는 앨범 아트를 골라 주세요.'),
      })
      .safeParse({
        // 수정이면 원래 값을 바탕으로 깔아 폼에 없는 필드(곡 목록 등)를 지키고, 그 위에 폼의 값을 덮습니다.
        ...(album ?? { trackIds: [] }),
        id,
        title: text(data, 'title'),
        artists: splitList(text(data, 'artists')),
        albumType: text(data, 'albumType'),
        genre: text(data, 'genre'),
        agency: text(data, 'agency'),
        released: text(data, 'released'),
        artPath: text(data, 'artPath'),
      });
    if (!parsed.success) {
      fail(errorsOf(parsed.error));
      return;
    }
    clear();
    save.mutate(parsed.data, { onSuccess: onDone });
  };

  return (
    <form ref={form} onSubmit={submit} noValidate>
      <div className="form-grid">
        {album ? null : <TextField label="앨범 ID" name="id" required hint="영문 소문자·숫자·붙임표(-). 만든 뒤에는 바꿀 수 없습니다." error={errors.id} />}
        <TextField label="앨범 제목" name="title" required defaultValue={album?.title} error={errors.title} className={album ? 'wide' : ''} />
        <TextField label="가수" name="artists" required hint="여럿이면 쉼표로 나눕니다." defaultValue={album?.artists.join(', ')} error={errors.artists} />
        <TextField label="앨범 종류" name="albumType" hint="예: 정규, 미니, 싱글" defaultValue={album?.albumType ?? '싱글'} />
        <TextField label="장르" name="genre" defaultValue={album?.genre} />
        <TextField label="기획사" name="agency" defaultValue={album?.agency} />
        <TextField label="발매일" name="released" type="date" required defaultValue={album?.released} error={errors.released} />
        {/* list 속성으로 아래 datalist와 이어, 입력하면서 후보를 고를 수 있게 합니다. */}
        <TextField label="앨범 아트" name="artPath" required list="gaon-art-paths" hint="공개 미디어의 그림 경로입니다. 예: art/bit.jpg" defaultValue={album?.artPath ?? ''} error={errors.artPath} />
        <datalist id="gaon-art-paths">
          {artPaths.map((path) => (
            <option key={path} value={path} />
          ))}
        </datalist>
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
