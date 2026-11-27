import { render } from '@testing-library/react';

import { UniverseBackdrop } from './Cosmos';
import { supportsWebGL2 } from './webgl';

jest.mock('./webgl', () => ({ supportsWebGL2: jest.fn(() => true) }));
const webgl = jest.mocked(supportsWebGL2);

function setMedia(reduce: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: (query: string) => ({ matches: reduce && query.includes('reduce'), media: query, addEventListener: () => undefined, removeEventListener: () => undefined }),
  });
}

describe('입장 화면 우주 배경', () => {
  beforeEach(() => webgl.mockReturnValue(true));

  it('장식이라 보조 기술에서 숨기고, 처음에는 정지 이미지를 보여 줍니다', () => {
    setMedia(false);
    const { container } = render(<UniverseBackdrop />);
    const root = container.firstElementChild;
    expect(root).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('img')).toHaveAttribute('alt', '');
  });

  it('WebGL2가 없으면 움직이는 장면을 띄우지 않고 정지 이미지만 둡니다', () => {
    setMedia(false);
    webgl.mockReturnValue(false);
    const { container } = render(<UniverseBackdrop />);
    expect(container.querySelector('iframe')).toBeNull();
    expect(container.querySelector('img')).not.toBeNull();
  });

  it('동작 줄이기를 켜면 움직이는 장면을 띄우지 않습니다', () => {
    setMedia(true);
    const { container } = render(<UniverseBackdrop />);
    expect(container.querySelector('iframe')).toBeNull();
  });

  it('WebGL2가 있으면 장면을 띄우고, 초점이 들어가지 않게 합니다', () => {
    setMedia(false);
    const { container } = render(<UniverseBackdrop />);
    const frame = container.querySelector('iframe');
    expect(frame).not.toBeNull();
    expect(frame).toHaveAttribute('tabindex', '-1');
    expect(frame?.getAttribute('src')).toMatch(/universe\.html$/);
  });
});
