import { createPull, isScrolledToTop, PULL_THRESHOLD, pullDistance } from './pullGesture';

/** 스크롤 영역 안의 요소처럼 꾸민 가짜 노드입니다(부모가 scrollTop만큼 내려가 있음). */
const inside = (scrollTop: number) => ({
  scrollTop: 0,
  parentElement: { scrollTop, parentElement: { scrollTop: 0, parentElement: null } },
});

describe('pullDistance', () => {
  it('손가락이 내려간 거리의 절반만 따라가고, 위로 올리면 0입니다', () => {
    expect(pullDistance(100, 100)).toBe(0);
    expect(pullDistance(100, 160)).toBe(30);
    expect(pullDistance(100, 40)).toBe(0);
  });

  it('아무리 당겨도 96px에서 멈춥니다', () => {
    expect(pullDistance(0, 1000)).toBe(96);
  });
});

describe('isScrolledToTop', () => {
  it('감싼 스크롤 영역이 하나라도 내려가 있으면 맨 위가 아닙니다', () => {
    expect(isScrolledToTop(inside(0))).toBe(true);
    expect(isScrolledToTop(inside(1))).toBe(false);
    expect(isScrolledToTop(null)).toBe(true);
  });
});

describe('createPull', () => {
  it('맨 위에서 임계 거리를 넘겨 당겼다 놓으면 새로 고칩니다', () => {
    const pull = createPull();
    pull.begin(1, 100, 100, inside(0));
    expect(pull.move(100, 104)).toBe(0);
    expect(pull.move(100, 100 + PULL_THRESHOLD * 2)).toBe(PULL_THRESHOLD);
    expect(pull.end()).toBe(true);
    // 끝난 뒤에는 다음 터치를 기다립니다.
    expect(pull.move(100, 400)).toBe(0);
    expect(pull.end()).toBe(false);
  });

  it('임계 거리에 못 미치게 당겼다 놓으면 새로 고치지 않습니다', () => {
    const pull = createPull();
    pull.begin(1, 100, 100, inside(0));
    expect(pull.move(100, 200)).toBe(50);
    expect(pull.end()).toBe(false);
  });

  it('스크롤이 맨 위가 아닐 때 시작한 터치는 무시합니다', () => {
    const pull = createPull();
    pull.begin(1, 100, 100, inside(120));
    expect(pull.move(100, 400)).toBe(0);
    expect(pull.end()).toBe(false);
  });

  it('두 손가락 터치(확대)는 무시합니다', () => {
    const pull = createPull();
    pull.begin(2, 100, 100, inside(0));
    expect(pull.move(100, 400)).toBe(0);
    expect(pull.end()).toBe(false);
  });

  it('가로로 먼저 움직이면(가로 목록 넘기기) 그 터치는 끝까지 무시합니다', () => {
    const pull = createPull();
    pull.begin(1, 100, 100, inside(0));
    expect(pull.move(140, 105)).toBe(0);
    expect(pull.move(140, 400)).toBe(0);
    expect(pull.end()).toBe(false);
  });

  it('당기다 스크롤이 생기면 당김을 거둡니다', () => {
    const pull = createPull();
    const target = inside(0);
    pull.begin(1, 100, 100, target);
    expect(pull.move(100, 300)).toBe(96);
    target.parentElement.scrollTop = 10;
    expect(pull.move(100, 300)).toBe(0);
    expect(pull.end()).toBe(false);
  });
});
