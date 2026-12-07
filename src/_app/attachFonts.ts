// 한글 글꼴의 "나머지 조각"을 급하지 않을 때 붙이는 도우미입니다(웹·PC 앱).
// 화면에 쓰는 글자는 작은 파일로 먼저 받고, 드물게 쓰는 글자의 조각 목록(CSS)은 첫 화면이 다 그려진 뒤에 붙입니다.

/** 페이지를 다 받은 뒤 기다리는 시간입니다. 첫 화면 그리기와 겹치지 않게 합니다. */
const DELAY_MS = 1000;
// 브라우저가 한가해지기를 기다리는 최대 시간입니다. 이 시간이 지나면 바빠도 붙입니다.
const IDLE_TIMEOUT_MS = 2000;

/**
 * 한글 함렛의 나머지 글자 조각 CSS를 페이지를 다 받고 한가할 때 붙입니다.
 * 취소 함수를 돌려줍니다(화면이 사라질 때 부릅니다).
 */
export function attachFonts(href: string): () => void {
  // 취소할 때 정리해야 하는 것들을 기억해 둡니다(타이머, 한가할 때 예약, 붙인 link 요소).
  let timer: ReturnType<typeof setTimeout> | undefined;
  let idle: number | undefined;
  let link: HTMLLinkElement | undefined;
  // `<link rel="stylesheet">`를 만들어 head에 붙입니다.
  const attach = () => {
    link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    // print로 걸어 가장 낮은 우선순위로 받고(화면 그리기를 막지 않음), 다 받은 뒤 화면에 적용합니다.
    link.media = 'print';
    link.onload = () => {
      if (link) link.media = 'all';
    };
    document.head.append(link);
  };
  // 1초 뒤, 브라우저가 한가할 때(requestIdleCallback) 붙입니다. 이 기능이 없는 브라우저(Safari 일부)는 바로 붙입니다.
  const schedule = () => {
    timer = setTimeout(() => {
      if (typeof window.requestIdleCallback === 'function')
        idle = window.requestIdleCallback(attach, { timeout: IDLE_TIMEOUT_MS });
      else attach();
    }, DELAY_MS);
  };
  // 페이지를 이미 다 받았으면 바로 예약하고, 아니면 load 이벤트를 한 번만 기다립니다.
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });
  // 취소: 예약한 것을 모두 지우고 붙인 link도 떼어 냅니다.
  return () => {
    clearTimeout(timer);
    window.removeEventListener('load', schedule);
    if (idle !== undefined) window.cancelIdleCallback(idle);
    link?.remove();
  };
}
