// 곡 추가·수정 폼입니다. 칸이 가장 많고, 가사와 FLAC 파일 정보까지 다룹니다.

import { z } from 'zod';

import { BIT_DEPTHS, SAMPLE_RATES, getRepository, trackSchema, type Album, type Track } from '@admin/shared/api';
import { errorsOf, formatRate, splitList, text } from '@admin/shared/lib';
import { SelectField, TextArea, TextField, useFormAction } from '@admin/shared/ui';

import { useSave } from '../model/useSave';

// 곡 id에 쓸 수 있는 글자입니다(영문 소문자·숫자·붙임표).
const SLUG = /^[a-z0-9-]+$/;

/** 가사 한 줄은 「초|가사」로 적습니다. 예: 2.5|닫힌 창틈으로 새어 든 아침. 잘못된 줄이 있으면 몇 번째 줄인지 알려 줍니다. */
export function parseLyrics(value: string) {
  const lines = value.split('\n').map((line) => line.trim()).filter(Boolean);
  const parsed = lines.map((line) => {
    // 첫 `|` 앞이 시각, 뒤가 가사입니다. 가사 안에 `|`가 있어도 다시 이어 붙여 잃지 않습니다.
    const [time, ...rest] = line.split('|');
    return { t: Number(time), text: rest.join('|').trim() };
  });
  const bad = parsed.findIndex((line) => !Number.isFinite(line.t) || line.t < 0 || !line.text);
  return bad === -1 ? { lyrics: parsed.sort((a, b) => a.t - b.t) } : { error: `${bad + 1}번째 줄을 「초|가사」 모양으로 적어 주세요.` };
}

// 저장된 가사를 입력 칸에 보여 줄 글자로 되돌립니다(parseLyrics의 반대).
export const lyricsText = (lyrics: Track['lyrics']) => lyrics.map((line) => `${line.t}|${line.text}`).join('\n');

type Props = { track?: Track; albums: Album[]; existingIds: string[]; onDone: () => void };

/** 곡 추가·수정 폼입니다. 앨범 이름·발매일·그림은 고른 앨범을 따릅니다. */
export function TrackForm({ track, albums, existingIds, onDone }: Props) {
  const save = useSave(async (value: Track) => (await getRepository()).saveTrack(value), (value) => `「${value.title}」 곡을 저장했습니다.`);

  // 폼을 보내면 도는 액션입니다. 훅이 폼의 값을 FormData로 꺼내 넘겨 주고, 여기서 돌려준 오류를 칸에 보여 준 뒤 첫 오류 칸으로 초점을 옮깁니다.
  const { form, errors, pending, onSubmit } = useFormAction(async (data) => {
    // 스키마로 잡기 어려운 검사(id 겹침, 앨범 고르기, 가사 모양)의 오류를 먼저 모읍니다.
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
    // 저장할 곡을 조립합니다. 앨범에서 오는 값(앨범 이름, 발매일, 그림)은 고른 앨범을 따르고,
    // 숫자 칸은 Number로 바꿉니다(숫자가 아니면 NaN이 되어 아래 스키마 검사에 걸립니다).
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
      // 값이 있을 때만 필드를 넣는 방법입니다. 없으면 빈 객체를 펼쳐 아무것도 더하지 않습니다.
      ...(album?.discPath ? { discPath: album.discPath } : {}),
      likes: track?.likes ?? 0,
      lyrics: 'lyrics' in lyrics && lyrics.lyrics ? lyrics.lyrics : [],
      rank: track?.rank ?? null,
    };
    // 공용 스키마에 이 폼의 오류 문구를 덧붙여 검사합니다.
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
    // 스키마의 오류와 앞에서 모은 오류를 합칩니다. 같은 칸이면 뒤에 펼친 쪽(직접 검사한 것)이 이깁니다.
    const all = { ...(parsed.success ? {} : errorsOf(parsed.error)), ...next };
    if (Object.keys(all).length > 0 || !parsed.success) return all;
    // 통과하면 저장하고, 성공하면 창을 닫습니다. parsed.data는 검사를 통과해 타입이 확정된 값입니다.
    // mutateAsync는 저장이 끝날 때까지 기다릴 수 있는 Promise를 돌려줍니다. 기다리는 동안 pending이 켜져 저장 단추가 잠깁니다.
    try {
      await save.mutateAsync(parsed.data);
      onDone();
    } catch {
      // 저장 실패는 useSave가 이미 알림(alert)으로 알렸습니다. 여기서 다시 던지면 화면 전체가 오류로 넘어가므로 삼킵니다.
    }
  });

  return (
    <form ref={form} onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        {track ? null : <TextField label="곡 ID" name="id" required hint="주소와 파일 이름에 쓰는 이름입니다. 만든 뒤에는 바꿀 수 없습니다." error={errors.id} />}
        <TextField label="곡 제목" name="title" required defaultValue={track?.title} error={errors.title} className={track ? 'wide' : ''} />
        {/* 앨범은 목록에서 고릅니다. */}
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
          {/* 다른 칸과 줄을 맞추려고 둔 보이는 레이블입니다. 체크박스의 이름은 아래 label의 글자에서 나오므로 숨깁니다. */}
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
      {/* 관련된 칸을 fieldset으로 묶고 legend로 묶음의 이름을 붙입니다. 화면 낭독기가 칸마다 묶음 이름을 함께 읽습니다. */}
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
        <button type="submit" className="solid-button" disabled={pending}>
          저장
        </button>
      </div>
    </form>
  );
}
