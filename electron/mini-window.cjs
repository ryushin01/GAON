// 작은 창(미니 재생기)입니다. 새 창을 띄우지 않고 쓰던 창을 줄여 맨 앞에 둡니다. 창이 하나라 소리도 하나이고 끊기지 않습니다.

// 작은 창의 크기입니다. 그림·제목·가사 한 줄·진행 막대·조작·음량이 스크롤 없이 들어갑니다.
const MINI = { width: 340, height: 480 };
// 화면 가장자리와의 간격입니다.
const GAP = 24;

/** 그 화면의 오른쪽 아래 자리를 돌려줍니다. area는 작업 표시줄·독을 뺀 영역입니다. */
function miniBounds(area) {
  return { ...MINI, x: area.x + area.width - MINI.width - GAP, y: area.y + area.height - MINI.height - GAP };
}

/** 창마다 하나씩 만듭니다. normal은 보통 창의 최소 크기입니다. */
function createMiniWindow(win, screen, normal) {
  // 줄이기 전의 자리와 상태입니다. null이면 보통 창입니다.
  let before = null;
  return {
    isOn: () => before !== null,
    set(on) {
      if (win.isDestroyed() || on === (before !== null)) return;
      if (on) {
        // 전체 화면과 최대화는 크기를 바꿀 수 없어 먼저 풉니다. getNormalBounds는 풀었을 때의 자리입니다.
        before = { bounds: win.getNormalBounds(), maximized: win.isMaximized() };
        const shrink = () => {
          if (before === null || win.isDestroyed()) return;
          win.setMinimumSize(MINI.width, MINI.height);
          win.setBounds(miniBounds(screen.getDisplayMatching(win.getBounds()).workArea));
          win.setAlwaysOnTop(true);
        };
        if (win.isFullScreen()) {
          win.once('leave-full-screen', shrink);
          win.setFullScreen(false);
          return;
        }
        if (before.maximized) win.unmaximize();
        shrink();
        return;
      }
      const { bounds, maximized } = before;
      before = null;
      win.setAlwaysOnTop(false);
      win.setMinimumSize(normal.width, normal.height);
      win.setBounds(bounds);
      if (maximized) win.maximize();
    },
  };
}

module.exports = { createMiniWindow, miniBounds, MINI };
