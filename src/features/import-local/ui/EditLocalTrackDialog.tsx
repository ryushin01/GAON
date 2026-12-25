// 등록한 내 FLAC의 곡 정보를 고치는 창입니다.

import type { Track } from '@/entities/music';

import { updateLocal } from '../model/importFlac';
import { useGenreOptions } from '../model/useGenreOptions';

import { LocalTrackDialog } from './LocalTrackDialog';

type Props = {
  /** 고칠 곡입니다. null이면 창을 닫습니다. */
  track: Track | null;
  onClose: () => void;
  /** 고친 곡을 알려 줍니다(재생 목록에 든 곡 정보를 맞출 때 씁니다). */
  onSaved?: (track: Track) => void;
};

export function EditLocalTrackDialog({ track, onClose, onSaved }: Props) {
  const genres = useGenreOptions();
  return (
    <LocalTrackDialog
      visible={track != null}
      heading="곡 정보 수정"
      track={track}
      genres={genres}
      onCancel={onClose}
      onSave={(fields) => {
        if (track) onSaved?.(updateLocal(track, fields));
        onClose();
      }}
    />
  );
}
