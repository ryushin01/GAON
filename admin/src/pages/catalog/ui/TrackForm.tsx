import { useRef, useState, type FormEvent } from 'react';
import { z } from 'zod';

import { BIT_DEPTHS, SAMPLE_RATES, getRepository, trackSchema, type Album, type Track } from '@admin/shared/api';
import { formatRate, splitList } from '@admin/shared/lib';
import { SelectField, TextArea, TextField, focusFirstInvalid } from '@admin/shared/ui';

import { errorsOf, text } from '../model/formErrors';
import { useSave } from '../model/useSave';

const SLUG = /^[a-z0-9-]+$/;

/** 가사 한 줄은 「초|가사」로 적습니다. 예: 2.5|닫힌 창틈으로 새어 든 아침 */
export function parseLyrics(value: string) {
  const lines = value.split('\n').map((line) => line.trim()).filter(Boolean);
  const parsed = lines.map((line) => {
    const [time, ...rest] = line.split('|');
    return { t: Number(time), text: rest.join('|').trim() };
  });
  const bad = parsed.findIndex((line) => !Number.isFinite(line.t) || line.t < 0 || !line.text);
  return bad === -1 ? { lyrics: parsed.sort((a, b) => a.t - b.t) } : { error: `${bad + 1}번째 줄을 「초|가사」 모양으로 적어 주세요.` };
}

export const lyricsText = (lyrics: Track['lyrics']) => lyrics.map((line) => `${line.t}|${line.text}`).join('\n');

type Props = { track?: Track; albums: Album[]; existingIds: string[]; onDone: () => void };

/** 곡 추가·수정 폼입니다. 앨범 이름·발매일·그림은 고른 앨범을 따릅니다. */
export function TrackForm({ track, albums, existingIds, onDone }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const save = useSave(async (value: Track) => (await getRepository()).saveTrack(value), (value) => `「${value.title}」 곡을 저장했습니다.`);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: Record<string, string> = {};
    const id = track?.id ?? text(data, 'id');
    if (!track) {
      if (!SLUG.test(id)) next.id = '영문 소문자·숫자·붙임표(-)로 적어 주세요. 예: new-song-1';
      else if (existingIds.includes(id)) next.id = '이미 있는 곡 ID입니다.';
    }
    const album = albums.find((a) => a.id === text(data, 'albumId'));
    if (!album) next.albumId = '앨범을 골라 주세요.';
    const lyrics = parseLyrics(String(data.get('lyrics') ?? ''));
    if ('error' in lyrics && lyrics.error) next.lyrics = lyrics.error;
    const candidate = {
      ...(track ?? {}),
      id,
      albumId: album?.id ?? '',
      title: text(data, 'title'),
      artists: splitList(text(data, 'artists')),
      featuring: splitList(text(data, 'featuring')),
      albumTitle: album?.title ?? '',
      genre: text(data, 'genre') || album?.genre || '',
      released: album?.released ?? '',
      trackNumber: Number(text(data, 'trackNumber')),
      isTitleTrack: data.get('isTitleTrack') === 'on',
      lyricists: splitList(text(data, 'lyricists')),
      composers: splitList(text(data, 'composers')),
      arrangers: splitList(text(data, 'arrangers')),
      durationSec: Number(text(data, 'durationSec')),
      sampleRate: Number(text(data, 'sampleRate')),
      bitDepth: Number(text(data, 'bitDepth')),
      channels: Number(text(data, 'channels')),
      fileSize: Number(text(data, 'fileSize')),
      audioPath: text(data, 'audioPath'),
      artPath: album?.artPath ?? '',
      ...(album?.discPath ? { discPath: album.discPath } : {}),
      likes: track?.likes ?? 0,
      lyrics: 'lyrics' in lyrics && lyrics.lyrics ? lyrics.lyrics : [],
      rank: track?.rank ?? null,
    };
    const parsed = trackSchema
      .extend({
        title: z.string().trim().min(1, '곡 제목을 입력해 주세요.'),
        artists: z.array(z.string()).min(1, '가수를 한 명 이상 적어 주세요.'),
        trackNumber: z.number({ error: '트랙 번호를 숫자로 적어 주세요.' }).int('트랙 번호는 정수로 적어 주세요.').positive('트랙 번호는 1 이상입니다.'),
        durationSec: z.number({ error: '길이를 초 단위 숫자로 적어 주세요.' }).positive('길이는 0초보다 길어야 합니다.'),
        channels: z.number({ error: '채널 수를 숫자로 적어 주세요.' }).int().min(1, '채널은 1~8입니다.').max(8, '채널은 1~8입니다.'),
        fileSize: z.number({ error: '파일 크기를 바이트 숫자로 적어 주세요.' }).int('파일 크기는 정수(바이트)입니다.').nonnegative('파일 크기는 0 이상입니다.'),
        audioPath: z.string().regex(/^audio\/[a-z0-9-]+\.flac$/, 'audio/파일이름.flac 모양으로 적어 주세요(FLAC만 받습니다).'),
      })
      .safeParse(candidate);
    const all = { ...(parsed.success ? {} : errorsOf(parsed.error)), ...next };
    if (Object.keys(all).length > 0 || !parsed.success) {
      setErrors(all);
      requestAnimationFrame(() => focusFirstInvalid(form.current));
      return;
    }
    setErrors({});
    save.mutate(parsed.data, { onSuccess: onDone });
  };

  return (
    <form ref={form} onSubmit={submit} noValidate>
      <div className="form-grid">
        {track ? null : <TextField label="곡 ID" name="id" required hint="주소와 파일 이름에 쓰는 이름입니다. 만든 뒤에는 바꿀 수 없습니다." error={errors.id} />}
        <TextField label="곡 제목" name="title" required defaultValue={track?.title} error={errors.title} className={track ? 'wide' : ''} />
        <SelectField label="앨범" name="albumId" required defaultValue={track?.albumId ?? ''} error={errors.albumId}>
          <option value="">앨범 고르기</option>
          {albums.map((album) => (
            <option key={album.id} value={album.id}>
              {album.title} — {album.artists.join(', ')}
            </option>
          ))}
        </SelectField>
        <TextField label="트랙 번호" name="trackNumber" inputMode="numeric" required defaultValue={track?.trackNumber ?? 1} error={errors.trackNumber} />
        <TextField label="가수" name="artists" required hint="여럿이면 쉼표로 나눕니다." defaultValue={track?.artists.join(', ')} error={errors.artists} />
        <TextField label="피처링" name="featuring" hint="없으면 비워 둡니다." defaultValue={track?.featuring.join(', ')} error={errors.featuring} />
        <TextField label="장르" name="genre" hint="비우면 앨범 장르를 씁니다." defaultValue={track?.genre} />
        <div className="field">
          <span className="label" aria-hidden="true">
            타이틀곡
          </span>
          <label className="check">
            <input type="checkbox" name="isTitleTrack" defaultChecked={track?.isTitleTrack ?? false} />
            앨범의 타이틀곡입니다
          </label>
        </div>
        <TextField label="작사" name="lyricists" defaultValue={track?.lyricists.join(', ')} />
        <TextField label="작곡" name="composers" defaultValue={track?.composers.join(', ')} />
        <TextField label="편곡" name="arrangers" defaultValue={track?.arrangers.join(', ')} className="wide" />
        <TextArea label="가사" name="lyrics" className="wide" hint="한 줄에 「초|가사」로 적습니다. 예: 2.5|닫힌 창틈으로 새어 든 아침" defaultValue={track ? lyricsText(track.lyrics) : ''} error={errors.lyrics} />
      </div>
      <fieldset className="wide" style={{ marginTop: 32 }}>
        <legend>FLAC 파일 정보</legend>
        <div className="form-grid">
          <TextField label="음원 경로" name="audioPath" required hint="공개 미디어 안의 경로입니다. 예: audio/bit-1.flac" defaultValue={track?.audioPath ?? (track ? '' : 'audio/')} error={errors.audioPath} />
          <TextField label="길이(초)" name="durationSec" inputMode="decimal" required defaultValue={track?.durationSec ?? ''} error={errors.durationSec} />
          <SelectField label="샘플레이트" name="sampleRate" defaultValue={track?.sampleRate ?? 96000}>
            {SAMPLE_RATES.map((rate) => (
              <option key={rate} value={rate}>
                {formatRate(rate)}
              </option>
            ))}
          </SelectField>
          <SelectField label="비트 깊이" name="bitDepth" defaultValue={track?.bitDepth ?? 24}>
            {BIT_DEPTHS.map((bits) => (
              <option key={bits} value={bits}>
                {bits}bit
              </option>
            ))}
          </SelectField>
          <TextField label="채널" name="channels" inputMode="numeric" defaultValue={track?.channels ?? 2} error={errors.channels} />
          <TextField label="파일 크기(바이트)" name="fileSize" inputMode="numeric" defaultValue={track?.fileSize ?? 0} error={errors.fileSize} />
        </div>
      </fieldset>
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
