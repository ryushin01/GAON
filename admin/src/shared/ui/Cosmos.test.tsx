import { act, render } from '@testing-library/react';

import { UniverseBackdrop } from './Cosmos';
import { UNIVERSE_DRAWN } from './webgl';

describe('입장 화면 우주 배경', () => {
  it('장식이라 보조 기술에서 숨기고, 정지 이미지를 먼저 보여 주며 장면에는 초점이 들어가지 않습니다', () => {
    const { container } = render(<UniverseBackdrop />);
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('img')).toHaveAttribute('alt', '');
    const frame = container.querySelector('iframe');
    expect(frame).toHaveAttribute('tabindex', '-1');
    expect(frame?.getAttribute('src')).toMatch(/universe\.html$/);
    expect(frame).not.toHaveClass('is-shown');
  });

  it('같은 출처의 iframe이 장면을 그렸다고 알려 올 때만 정지 이미지 위로 겹칩니다', () => {
    const { container } = render(<UniverseBackdrop />);
    const frame = container.querySelector('iframe');
    act(() => {
      window.dispatchEvent(new MessageEvent('message', { data: UNIVERSE_DRAWN, origin: 'https://evil.example' }));
    });
    expect(frame).not.toHaveClass('is-shown');
    act(() => {
      window.dispatchEvent(new MessageEvent('message', { data: UNIVERSE_DRAWN, origin: window.location.origin }));
    });
    expect(frame).toHaveClass('is-shown');
  });
});
