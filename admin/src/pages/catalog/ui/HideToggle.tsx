import { getRepository, type ItemKind } from '@admin/shared/api';

import { useSave } from '../model/useSave';

/** 숨기면 다음 게시부터 앱에서 빠집니다. 데이터는 지우지 않아 다시 보이게 할 수 있습니다. */
export function HideToggle({ kind, id, name, hidden }: { kind: ItemKind; id: string; name: string; hidden: boolean }) {
  const toggle = useSave(
    async (next: boolean) => (await getRepository()).setHidden(kind, id, next),
    (next) => (next ? `${name}을(를) 숨겼습니다. 다음 게시부터 앱에서 빠집니다.` : `${name}을(를) 다시 보이게 했습니다.`),
  );
  return (
    <button type="button" className="ghost-button" aria-pressed={hidden} onClick={() => toggle.mutate(!hidden)} disabled={toggle.isPending}>
      숨김<span className="visually-hidden"> {name}</span>
    </button>
  );
}
