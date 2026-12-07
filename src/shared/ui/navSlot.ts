// 상단 메뉴와 화면이 주고받는 작은 전역 상태입니다(zustand).

import type { ReactNode } from 'react';
import { create } from 'zustand';

type NavSlot = {
  /** 화면이 상단 메뉴 끝에 넣고 싶은 요소입니다(홈의 "목록" 버튼). */
  node: ReactNode;
  setNode: (node: ReactNode) => void;
  /** 홈의 인트로가 도는 동안에는 메뉴 대신 로고와 진행 문구만 보여 줍니다. */
  booting: boolean;
  setBooting: (booting: boolean) => void;
};

/**
 * 화면이 상단 메뉴 끝에 자기 조작 버튼을 넣는 자리입니다.
 * 상단 메뉴(widgets)와 홈 화면(_pages)은 서로를 직접 가져올 수 없어(FSD 층 규칙), 둘 다 볼 수 있는 shared에 자리를 둡니다.
 */
export const useNavSlot = create<NavSlot>((set) => ({
  node: null,
  setNode: (node) => set({ node }),
  booting: true,
  setBooting: (booting) => set({ booting }),
}));
