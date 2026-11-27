import { create } from 'zustand';

type Announce = { message: string; tone: 'status' | 'alert'; count: number };
const useAnnounce = create<Announce>(() => ({ message: '', tone: 'status', count: 0 }));

/** 저장·게시 결과를 알립니다. 화면을 옮기지 않는 안내라 상태 영역의 글만 바꿉니다. */
export function announce(message: string, tone: Announce['tone'] = 'status') {
  useAnnounce.setState((s) => ({ message, tone, count: s.count + 1 }));
}

/** 처음부터 있는 알림 영역입니다(role=status·alert). 화면 아래 고정이 아니라 본문 첫머리에 둡니다. */
export function LiveRegion() {
  const { message, tone, count } = useAnnounce();
  return (
    <>
      {/* 보이는 안내입니다. 읽어 주기는 아래 상태 영역이 맡아 두 번 읽지 않게 숨깁니다. */}
      {message ? (
        <p key={count} className="toast" data-tone={tone} aria-hidden="true">
          {message}
        </p>
      ) : null}
      <p className="visually-hidden" role="status">
        {tone === 'status' ? message : ''}
      </p>
      <p className="visually-hidden" role="alert">
        {tone === 'alert' ? message : ''}
      </p>
    </>
  );
}

export function useLastAnnouncement() {
  return useAnnounce((s) => s.message);
}
