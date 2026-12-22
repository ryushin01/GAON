// 웹·PC 앱의 터치 당김(당겨서 새로 고침) 계산입니다. 화면·브라우저 없이 검사할 수 있게 순수 로직만 둡니다.
// 터치 이벤트를 듣고 진행 표시를 그리는 쪽은 WebPull.web.tsx입니다.

/** 이만큼(화면에 보이는 거리, px) 넘게 당겼다 놓으면 새로 고칩니다. */
export const PULL_THRESHOLD = 64;
const PULL_MAX = 96;
/** 손가락이 움직인 거리의 절반만 따라가 당기는 느낌(저항)을 줍니다. */
const RESISTANCE = 0.5;
/** 이만큼 움직이기 전에는 세로 당김인지 가로 넘김인지 정하지 않습니다. */
const SLOP = 8;

/** DOM 요소에서 이 계산이 쓰는 부분만 적은 모양입니다. */
type Scrollable = { scrollTop: number; parentElement: Scrollable | null };

/** 손가락이 내려간 거리에서 화면에 보일 당김 거리를 구합니다(위로 올리면 0, 최대 PULL_MAX). */
export const pullDistance = (startY: number, y: number) =>
  Math.min(PULL_MAX, Math.max(0, (y - startY) * RESISTANCE));

/** 터치한 곳을 감싼 스크롤 영역이 하나라도 내려가 있으면 맨 위가 아닙니다. */
export const isScrolledToTop = (target: Scrollable | null) => {
  for (let node = target; node; node = node.parentElement) if (node.scrollTop > 0) return false;
  return true;
};

/** 터치 한 번(시작 → 이동 → 끝)의 당김을 따라갑니다. */
export const createPull = () => {
  let start: { x: number; y: number; target: Scrollable } | null = null;
  let vertical = false;
  let distance = 0;

  return {
    begin(touches: number, x: number, y: number, target: Scrollable) {
      // 두 손가락(확대)이거나 스크롤이 맨 위가 아니면 당김으로 보지 않습니다.
      start = touches === 1 && isScrolledToTop(target) ? { x, y, target } : null;
      vertical = false;
      distance = 0;
    },
    /** 지금 당긴 거리(px)를 돌려줍니다. */
    move(x: number, y: number) {
      if (!start) return 0;
      if (!vertical) {
        const dx = Math.abs(x - start.x);
        const dy = Math.abs(y - start.y);
        if (dx < SLOP && dy < SLOP) return 0;
        // 가로로 먼저 움직였으면 가로 목록을 넘기는 것이라 이 터치는 끝까지 무시합니다.
        if (dx > dy) {
          start = null;
          return 0;
        }
        vertical = true;
      }
      // 당기다 위로 올려 스크롤이 생기면 당김을 거둡니다.
      distance = isScrolledToTop(start.target) ? pullDistance(start.y, y) : 0;
      return distance;
    },
    /** 손을 뗐을 때 임계 거리를 넘겼으면 true(새로 고침)입니다. */
    end() {
      const refresh = start !== null && distance >= PULL_THRESHOLD;
      start = null;
      distance = 0;
      return refresh;
    },
  };
};
