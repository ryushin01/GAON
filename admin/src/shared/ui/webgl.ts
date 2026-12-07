// 입장 화면의 3D 우주 배경을 그릴 수 있는 기기인지 알아보는 도우미입니다.

/** 소프트웨어로 GPU를 흉내 내는 렌더러입니다. 장면이 너무 무거워 정지 이미지로 대신합니다. */
const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software/i;

/** 확인에 쓰는 WebGL 문맥의 일부입니다(테스트가 흉내 낼 수 있게 좁힘). */
export type GLProbe = { RENDERER: number; getParameter: (name: number) => unknown; getExtension: (name: string) => unknown };

// 모르는 값에서 숫자 필드를 안전하게 꺼냅니다. 객체인지, 키가 있는지, 숫자인지 차례로 확인합니다.
function numberField(value: unknown, key: string): number | null {
  if (typeof value !== 'object' || value === null || !(key in value)) return null;
  const field: unknown = Reflect.get(value, key);
  return typeof field === 'number' ? field : null;
}

// 확인에 쓴 WebGL 문맥을 바로 놓아 줍니다.
function loseContext(gl: GLProbe) {
  const ext = gl.getExtension('WEBGL_lose_context');
  if (typeof ext === 'object' && ext !== null && 'loseContext' in ext && typeof ext.loseContext === 'function') ext.loseContext();
}

/**
 * 우주 배경 장면을 움직여 그릴 수 있는지 봅니다. WebGL2가 있고, 하드웨어 GPU로 그릴 때만 참입니다.
 * 확인에 쓴 문맥은 바로 놓아 GPU 자원을 붙잡지 않습니다.
 */
export function supportsWebGL2(create: () => GLProbe | null = () => document.createElement('canvas').getContext('webgl2')): boolean {
  try {
    const gl = create();
    if (!gl) return false;
    const unmasked = numberField(gl.getExtension('WEBGL_debug_renderer_info'), 'UNMASKED_RENDERER_WEBGL');
    const renderer = String(gl.getParameter(unmasked ?? gl.RENDERER) ?? '');
    loseContext(gl);
    return !SOFTWARE_RENDERER.test(renderer);
  } catch {
    return false;
  }
}

/** 우주 배경 iframe이 장면을 다 그렸다고 부모(입장 화면)에 알리는 메시지입니다. */
export const UNIVERSE_DRAWN = 'gaon-universe:drawn';

/** 장면을 움직여 그릴지 정합니다. 동작 줄이기를 켰거나 하드웨어 WebGL2가 없으면 정지 이미지만 둡니다. */
export function shouldDrawUniverse(reduceMotion: boolean, webgl: () => boolean = supportsWebGL2): boolean {
  return !reduceMotion && webgl();
}
