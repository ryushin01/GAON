import { shouldDrawUniverse, supportsWebGL2, type GLProbe } from './webgl';

/** WebGL2 문맥을 흉내 냅니다(렌더러 이름만 다름). */
function probe(renderer: string, lose = jest.fn()): GLProbe {
  return {
    RENDERER: 0x1f01,
    getExtension: (name) => (name === 'WEBGL_debug_renderer_info' ? { UNMASKED_RENDERER_WEBGL: 0x9246 } : name === 'WEBGL_lose_context' ? { loseContext: lose } : null),
    getParameter: () => renderer,
  };
}

describe('우주 배경을 움직여 그릴 수 있는지', () => {
  it('하드웨어 GPU면 움직이는 장면을 쓰고, 확인에 쓴 문맥은 바로 놓습니다', () => {
    const lose = jest.fn();
    expect(supportsWebGL2(() => probe('ANGLE (Apple, Apple M2, OpenGL 4.1)', lose))).toBe(true);
    expect(lose).toHaveBeenCalled();
  });

  it('소프트웨어 렌더러(SwiftShader 등)면 정지 이미지로 대신합니다', () => {
    expect(supportsWebGL2(() => probe('ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device))'))).toBe(false);
  });

  it('WebGL2가 없거나 확인 중 오류가 나면 정지 이미지로 대신합니다', () => {
    expect(supportsWebGL2(() => null)).toBe(false);
    expect(
      supportsWebGL2(() => {
        throw new Error('blocked');
      }),
    ).toBe(false);
  });
});

describe('우주 배경 장면을 그릴지', () => {
  it('동작 줄이기를 켜면 WebGL2가 있어도 그리지 않습니다', () => {
    const webgl = jest.fn(() => true);
    expect(shouldDrawUniverse(true, webgl)).toBe(false);
    expect(webgl).not.toHaveBeenCalled();
  });

  it('하드웨어 WebGL2가 있을 때만 그립니다', () => {
    expect(shouldDrawUniverse(false, () => true)).toBe(true);
    expect(shouldDrawUniverse(false, () => false)).toBe(false);
  });
});
