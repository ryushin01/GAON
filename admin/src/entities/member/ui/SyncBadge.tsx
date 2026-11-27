import type { SyncState } from '@admin/shared/lib';

const LABELS: Record<SyncState, string> = { recent: '최근 동기화', stale: '동기화 지연', never: '동기화 안 함' };

/** 동기화 상태를 모양(채운 원·마름모·빈 원)과 글자로 함께 보여 줍니다(색만으로 구분하지 않음). */
export function SyncBadge({ state }: { state: SyncState }) {
  return (
    <span className="badge" data-state={state}>
      {LABELS[state]}
    </span>
  );
}
