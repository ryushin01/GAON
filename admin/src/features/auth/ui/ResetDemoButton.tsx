// 데모 데이터 초기화 단추와 확인 창입니다.

import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { getRepository } from '@admin/shared/api';
import { KEEP_AUDIO } from '@admin/shared/config';
import { clearTrackAudio } from '@admin/shared/lib';
import { Sheet, announce } from '@admin/shared/ui';

/** 데모 데이터를 처음 상태로 되돌립니다. 되돌릴 수 없어 한 번 더 묻습니다. */
export function ResetDemoButton() {
  const client = useQueryClient();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="line-button" data-tone="flare" onClick={() => setOpen(true)}>
        데모 데이터 초기화
      </button>
      <Sheet open={open} title="데모 데이터를 초기화할까요?" onClose={() => setOpen(false)}>
        <p className="body-text">이 브라우저에 저장한 편집·숨김·TOP 100 순서·게시 기록{KEEP_AUDIO ? '과 음원 파일' : ''}을 모두 지우고 처음 데모 데이터로 되돌립니다. 되돌릴 수 없습니다.</p>
        <div className="form-actions">
          <button type="button" className="ghost-button" onClick={() => setOpen(false)}>
            취소
          </button>
          <button
            type="button"
            className="solid-button"
            onClick={async () => {
              await (await getRepository()).resetDemo();
              // 곡이 처음 상태로 돌아가면 이어 둔 음원도 쓸 곳이 없어 함께 지웁니다.
              if (KEEP_AUDIO) await clearTrackAudio();
              // 세션만 빼고 모든 데이터를 "낡았다"고 표시해 다시 받게 합니다. 화면이 처음 상태로 바뀝니다.
              await client.invalidateQueries({ predicate: (query) => query.queryKey[0] !== 'session' });
              setOpen(false);
              announce('데모 데이터를 처음 상태로 되돌렸습니다.');
            }}
          >
            초기화
          </button>
        </div>
      </Sheet>
    </>
  );
}
