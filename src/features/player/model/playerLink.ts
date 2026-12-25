// PC 앱이 밖에서 받은 재생 요청(gaon://player/…)을 엔진에 잇습니다. 주소는 메인 프로세스(electron/player-link.cjs)가 걸러 네 낱말만 옵니다.
// 웹과 휴대폰 앱에는 통로(window.gaonPlayer)가 없어 아무 일도 하지 않습니다.

import { create } from 'zustand';

import { useLibraryStore } from '@/entities/library';
import { useSessionStore } from '@/entities/session';

import { next, pause, play, previous } from './engine';
import { usePlayerStore } from './playerStore';

type PlayerBridge = { onCommand: (listener: (command: string) => void) => () => void };

/** 요청을 들어주지 못한 까닭입니다. 화면 안내(PlayerLinkNotice)가 읽습니다. */
export const usePlayerLink = create<{ refused: 'signed-out' | 'empty' | null }>(() => ({ refused: null }));

// 멈춤을 뺀 세 낱말의 동작입니다. 표에 없는 낱말은 버립니다.
const ACTIONS = new Map([
  ['play', play],
  ['next', next],
  ['previous', previous],
]);

function run(command: string) {
  // 멈춤은 소리를 내지 않으므로 언제나 듣습니다.
  if (command === 'pause') {
    pause();
    return;
  }
  const action = ACTIONS.get(command);
  if (!action) return;
  const refused = !useSessionStore.getState().session ? 'signed-out' : usePlayerStore.getState().queue.length === 0 ? 'empty' : null;
  usePlayerLink.setState({ refused });
  if (!refused) action();
}

/** 로그인 상태·보관함·지난 재생 목록을 모두 읽은 뒤 요청을 받기 시작합니다. 정리 함수를 돌려줍니다. */
export function startPlayerLink(): () => void {
  const bridge = (globalThis as { gaonPlayer?: PlayerBridge }).gaonPlayer;
  if (!bridge) return () => undefined;
  let stop: (() => void) | undefined;
  const begin = () => {
    if (stop || !useSessionStore.getState().ready || !useLibraryStore.persist.hasHydrated() || !usePlayerStore.persist.hasHydrated()) return;
    // 받기 시작하면 preload가 메인 프로세스에 준비됐다고 알리고, 앱을 켜게 한 요청이 그때 옵니다.
    stop = bridge.onCommand(run);
  };
  const waits = [useSessionStore.subscribe(begin), useLibraryStore.persist.onFinishHydration(begin), usePlayerStore.persist.onFinishHydration(begin)];
  begin();
  return () => {
    waits.forEach((unsubscribe) => unsubscribe());
    stop?.();
  };
}
