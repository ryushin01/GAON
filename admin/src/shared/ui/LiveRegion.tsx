// 저장·게시 같은 결과를 알리는 안내(토스트)와, 화면 낭독기용 알림 영역입니다.

import { create } from 'zustand';

// 알릴 글, 종류(안내·경고), 몇 번째 알림인지입니다.
type Announce = { message: string; tone: 'status' | 'alert'; count: number };
// 어느 컴포넌트에서나 알릴 수 있게 작은 스토어에 둡니다.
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
      {/* key에 횟수를 주어 같은 글을 다시 알려도 요소가 새로 만들어져 나타나는 효과가 다시 돕니다. */}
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

// 마지막 알림 글을 읽는 훅입니다(테스트용).
export function useLastAnnouncement() {
  return useAnnounce((s) => s.message);
}
