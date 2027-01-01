// PC 앱의 작은 창(electron/mini-window.cjs)을 켜고 끄는 통로입니다. 웹과 휴대폰 앱에는 통로가 없어 단추를 내지 않습니다.

type WindowBridge = { mini: (on: boolean) => void };

const bridge = () => (globalThis as { gaonWindow?: WindowBridge }).gaonWindow;

export const canShrinkWindow = () => bridge() !== undefined;
export const setMiniWindow = (on: boolean) => bridge()?.mini(on);
