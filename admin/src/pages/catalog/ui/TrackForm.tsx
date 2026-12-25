// 곡 추가·수정 폼입니다. 칸이 가장 많고, 가사와 FLAC 파일 정보까지 다룹니다. FLAC 파일을 고르면 메타데이터로 칸을 미리 채우고,
// 저장할 때 파일을 이 기기의 브라우저 저장소에 곡과 이어 둡니다(공개 데모는 흉내만).

import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useId, useState } from 'react';
import { z } from 'zod';

import { LOCAL_AUDIO_KEY } from '@admin/entities/catalog';
import { BIT_DEPTHS, SAMPLE_RATES, getRepository, trackSchema, type Album, type Track } from '@admin/shared/api';
import { KEEP_AUDIO } from '@admin/shared/config';
import { AUDIO_MAX_BYTES, errorsOf, formatBytes, formatRate, parseFlac, removeTrackAudio, saveTrackAudio, splitList, text, trackAudioUrl } from '@admin/shared/lib';
import { SelectField, TextArea, TextField, announce, useFormAction } from '@admin/shared/ui';

import { flacToFields, unsupportedQuality } from '../model/flacFields';
import type { Listen } from '../model/useListen';
import { useSave } from '../model/useSave';

import { ListenButton } from './ListenButton';

// 메타데이터를 읽으려고 파일 앞에서 읽는 최대 크기(8MB)입니다. 큰 앨범 아트가 들어 있어도 넉넉합니다(앱과 같은 값).
const HEADER_BYTES = 8 * 1024 * 1024;
// 곡 id에 쓸 수 있는 글자입니다(영문 소문자·숫자·붙임표).
const SLUG = /^[a-z0-9-]+$/;
// 파일 칸 아래 단추 줄의 스타일입니다. 컴포넌트 밖에 두어 렌더마다 새 객체를 만들지 않습니다.
const AUDIO_ROW = { marginTop: 12, justifyContent: 'flex-start', alignItems: 'center' } as const;
// 음원 파일 칸의 도움말입니다. 어디에 저장되고 누구에게 들리는지를 고르기 전에 알립니다.
const AUDIO_HINT = `태그(제목·가수·앨범·장르·트랙 번호)와 음질·길이·크기로 아래 칸을 채웁니다. ${
  KEEP_AUDIO ? '파일은 이 기기에만 저장되며 다른 기기와 앱 이용자에게는 들리지 않습니다.' : '데모에서는 파일을 저장하지 않습니다.'
} 곡을 게시해도 공개 음원은 생기지 않습니다.`;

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

/** genres는 장르 칸에서 골라 넣을 수 있는 기존 장르입니다(직접 적어도 됩니다). hasAudio는 이 기기에 이 곡의 음원이 있는지, listen은 목록과 나눠 쓰는 재생기입니다. */
type Props = { track?: Track; albums: Album[]; genres?: string[]; existingIds: string[]; hasAudio: boolean; listen: Listen; onDone: () => void };

/** 곡 추가·수정 폼입니다. 앨범 이름·발매일·그림은 고른 앨범을 따릅니다. */
export function TrackForm({ track, albums, genres = [], existingIds, hasAudio, listen, onDone }: Props) {
  // 장르 칸과 장르 목록(datalist)을 잇는 id, FLAC 파일을 읽지 못했을 때의 오류 문구입니다.
  const genreListId = useId();
  const [flacError, setFlacError] = useState('');
  // 검사를 통과한 파일과 들어 볼 주소입니다. 저장을 눌러야 이 기기에 저장합니다.
  const [picked, setPicked] = useState<{ file: File; url: string } | null>(null);
  // 파일을 읽는 동안에는 저장을 막아, 고른 음원이 빠진 채 저장되지 않게 합니다.
  const [reading, setReading] = useState(false);
  // 저장한 음원 빼기를 골랐는지입니다. 저장을 눌러야 지우므로 취소하면 그대로 남습니다.
  const [removing, setRemoving] = useState(false);
  // 곡 정보만 저장되고 음원 저장에 실패했을 때의 곡 ID입니다. 다시 저장하면 같은 곡에 이어 저장합니다.
  const [savedId, setSavedId] = useState('');
  const client = useQueryClient();
  const save = useSave(
    async (value: Track) => (await getRepository()).saveTrack(value),
    (value) => `「${value.title}」 곡을 저장했습니다.${picked && !KEEP_AUDIO ? ' 데모에서는 파일을 저장하지 않습니다.' : ''}`,
  );

  // 다른 파일을 고르거나 창을 닫으면 들어 볼 주소를 놓아 파일 데이터를 치울 수 있게 합니다.
  useEffect(() => () => (picked ? URL.revokeObjectURL(picked.url) : undefined), [picked]);

  /** 곡 정보를 저장한 뒤 음원을 이 기기에 저장하거나 지웁니다. 실패하면 파일 칸의 오류로 돌려주고 창을 열어 둡니다. */
  const keepAudio = async (value: Track) => {
    if (!KEEP_AUDIO || (!picked && !removing)) return undefined;
    try {
      if (picked) await saveTrackAudio(value.id, picked.file);
      else await removeTrackAudio(value.id);
      await client.invalidateQueries({ queryKey: LOCAL_AUDIO_KEY });
      announce(picked ? `「${value.title}」 곡을 저장하고 음원을 이 기기에 저장했습니다.` : `「${value.title}」 곡을 저장하고 이 기기의 음원을 지웠습니다.`);
      return undefined;
    } catch (error) {
      const message = `곡 정보는 저장했습니다. ${error instanceof Error ? error.message : '음원을 처리하지 못했습니다.'}`;
      setSavedId(value.id);
      setFlacError(message);
      announce(message, 'alert');
      return { audioFile: message };
    }
  };

  // 폼을 보내면 도는 액션입니다. 훅이 폼의 값을 FormData로 꺼내 넘겨 주고, 여기서 돌려준 오류를 칸에 보여 준 뒤 첫 오류 칸으로 초점을 옮깁니다.
  const { form, errors, pending, onSubmit } = useFormAction(async (data) => {
    // 스키마로 잡기 어려운 검사(id 겹침, 앨범 고르기, 가사 모양)의 오류를 먼저 모읍니다.
    const next: Record<string, string> = {};
    const id = track?.id ?? (savedId || text(data, 'id'));
    if (!track && !savedId) {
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
      const failed = await keepAudio(parsed.data);
      if (failed) return failed;
      onDone();
    } catch {
      // 저장 실패는 useSave가 이미 알림(alert)으로 알렸습니다. 여기서 다시 던지면 화면 전체가 오류로 넘어가므로 삼킵니다.
    }
  });

  /**
   * 고른 FLAC을 검사(크기·형식·음질)하고 메타데이터(태그, 음질, 길이, 크기)로 칸을 미리 채웁니다. 파일은 어디에도 올리지 않습니다.
   * 폼의 칸은 React가 값을 쥐지 않는 방식(defaultValue)이라 DOM의 값을 직접 바꿉니다. 운영자가 확인·수정한 뒤 저장합니다.
   */
  const readFlac = async (input: HTMLInputElement) => {
    const file = input.files?.[0];
    if (listen.playing === 'picked') listen.stop();
    setPicked(null);
    setFlacError('');
    if (!file) return;
    // 받지 않는 파일은 칸에서도 비워, 화면에 이름이 남아 저장되는 것처럼 보이지 않게 합니다.
    const reject = (message: string) => {
      input.value = '';
      setFlacError(message);
    };
    if (file.size > AUDIO_MAX_BYTES) {
      reject(`파일이 ${formatBytes(file.size)}입니다. ${formatBytes(AUDIO_MAX_BYTES)}까지 고를 수 있습니다.`);
      return;
    }
    setReading(true);
    try {
      const info = parseFlac(new Uint8Array(await file.slice(0, HEADER_BYTES).arrayBuffer()));
      // 읽는 사이에 다른 파일을 골랐으면 늦게 읽은 앞의 파일은 버립니다.
      if (input.files?.[0] !== file) return;
      const unsupported = unsupportedQuality(info);
      if (unsupported) {
        reject(unsupported);
        return;
      }
      for (const [name, value] of Object.entries(flacToFields(file, info, albums, !track))) {
        const field = form.current?.elements.namedItem(name);
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.value = value;
      }
      setPicked({ file, url: URL.createObjectURL(file) });
      setRemoving(false);
      announce(`「${file.name}」에서 곡 정보를 읽어 칸을 채웠습니다. 확인하고 저장해 주세요.`);
    } catch {
      // FLAC이 아니거나(NotFlacError) 읽다가 실패한 파일입니다. 칸은 건드리지 않습니다.
      reject('FLAC 파일이 아니거나 읽을 수 없습니다. .flac 파일을 골라 주세요.');
    } finally {
      setReading(false);
    }
  };

  // 고른 파일을 물립니다. 누른 단추가 사라지므로 초점을 파일 칸으로 옮깁니다.
  const cancelPick = () => {
    const input = form.current?.elements.namedItem('audioFile');
    if (!(input instanceof HTMLInputElement)) return;
    input.value = '';
    void readFlac(input);
    input.focus();
  };

  // 파일 칸 아래에 보여 줄 지금 상태입니다.
  let audioStatus = '';
  if (picked) audioStatus = `고른 파일: ${picked.file.name} · ${formatBytes(picked.file.size)}. ${!KEEP_AUDIO ? '데모에서는 파일을 저장하지 않습니다.' : hasAudio ? '저장하면 이 기기의 음원을 이 파일로 바꿉니다.' : '저장하면 이 기기에 저장합니다.'}`;
  else if (hasAudio) audioStatus = removing ? '저장하면 이 기기에서 음원을 지웁니다.' : '이 기기에 저장한 음원이 있습니다.';

  return (
    <form ref={form} onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <div className="wide">
          <TextField
            label="음원 파일(FLAC)"
            name="audioFile"
            type="file"
            accept=".flac,audio/flac,audio/x-flac"
            hint={AUDIO_HINT}
            error={flacError}
            onChange={(event) => void readFlac(event.currentTarget)}
          />
          {/* 상태 글은 처음부터 있는 영역의 내용만 바꿔, 창이 열려 있어도 화면 낭독기가 읽게 합니다. */}
          <div className="row-actions" style={audioStatus ? AUDIO_ROW : undefined}>
            <span role="status">{audioStatus}</span>
            {picked ? (
              <>
                <ListenButton listen={listen} id="picked" name={picked.file.name} load={async () => picked.url} />
                <button type="button" className="ghost-button" onClick={cancelPick}>
                  고른 파일 취소
                </button>
              </>
            ) : hasAudio && track ? (
              <>
                <ListenButton listen={listen} id={track.id} name={track.title} load={() => trackAudioUrl(track.id)} />
                <button type="button" className="ghost-button" aria-pressed={removing} onClick={() => setRemoving(!removing)}>
                  음원 빼기
                </button>
              </>
            ) : null}
          </div>
        </div>
        {track ? null : <TextField label="곡 ID" name="id" required readOnly={savedId !== ''} hint="주소와 파일 이름에 쓰는 이름입니다. 만든 뒤에는 바꿀 수 없습니다." error={errors.id} />}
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
        <TextField label="장르" name="genre" hint="기존 장르에서 고르거나 직접 적습니다. 비우면 앨범 장르를 씁니다." list={genreListId} defaultValue={track?.genre} />
        {/* 장르 칸에 글자를 치면 브라우저가 기존 장르를 골라 넣을 수 있게 보여 줍니다. */}
        <datalist id={genreListId}>
          {genres.map((genre) => (
            <option key={genre} value={genre} />
          ))}
        </datalist>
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
        <button type="submit" className="solid-button" disabled={pending || reading}>
          저장
        </button>
      </div>
    </form>
  );
}
