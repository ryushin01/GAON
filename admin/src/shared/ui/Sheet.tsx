// 편집·확인 대화상자입니다. 브라우저의 `<dialog>` 요소를 씁니다.

import { useEffect, useId, useRef, type ReactNode } from 'react';

type Props = { open: boolean; title: string; onClose: () => void; children: ReactNode };

/**
 * 편집 대화상자입니다. 네이티브 <dialog>의 showModal로 뒤를 막고(초점 가두기), Escape로 닫으며,
 * 닫히면 연 단추로 초점을 돌려줍니다.
 */
export function Sheet({ open, title, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  // 제목의 id입니다. dialog의 aria-labelledby가 가리켜 대화상자의 이름이 됩니다.
  const titleId = useId();
  // 대화상자를 연 요소를 기억해 두었다가 닫을 때 초점을 돌려줍니다.
  const opener = useRef<Element | null>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    // open 속성이 바뀌면 실제 dialog를 열고 닫습니다. showModal이 없는 환경(테스트)에서는 속성으로 대신합니다.
    if (open && !dialog.open) {
      opener.current = document.activeElement;
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      // 앞에서 창을 닫을 때의 스크롤 자리가 남아 있을 수 있어 맨 위부터 보여 줍니다.
      dialog.scrollTop = 0;
    } else if (!open && dialog.open) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
      if (opener.current instanceof HTMLElement) opener.current.focus();
    }
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby={titleId}
      // Escape를 누르면 브라우저가 cancel 이벤트를 냅니다. 스스로 닫히는 것을 막고 부모에 알려, 열림 상태를 React가 계속 쥐게 합니다.
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      {/* 닫혀 있을 때는 안의 내용을 그리지 않습니다. 다시 열면 폼이 처음 상태로 시작합니다. */}
      {open ? (
        <>
          <div className="sheet-head">
            <h2 className="subtitle" id={titleId}>
              {title}
            </h2>
            <button type="button" className="ghost-button" onClick={onClose}>
              닫기
            </button>
          </div>
          <div className="sheet-body">{children}</div>
        </>
      ) : null}
    </dialog>
  );
}
