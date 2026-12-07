// 단축키 안내 창이 열렸는지입니다. `?` 키와 설정 화면의 단추가 엽니다.
// 단축키 처리(shortcuts.ts)와 따로 둔 까닭: 공개 API(index.ts)가 가져오는 파일은 첫 묶음에 들어가므로, 여기엔 작은 상태만 둡니다.

import { create } from 'zustand';

export const useShortcutHelp = create<{ open: boolean }>(() => ({ open: false }));
