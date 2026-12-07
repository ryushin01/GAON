import { focusNode } from './focus';
import { goBackOr } from './goBack';

const mockRouter = { canGoBack: jest.fn(), back: jest.fn(), replace: jest.fn() };
jest.mock('expo-router', () => ({ router: { canGoBack: () => mockRouter.canGoBack(), back: () => mockRouter.back(), replace: (href: unknown) => mockRouter.replace(href) } }));

describe('focusNode', () => {
  it('초점을 받을 수 있는 요소면 옵션과 함께 초점을 옮깁니다', () => {
    const focus = jest.fn();
    focusNode({ focus }, { preventScroll: true });
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
  });
  it('요소가 없거나 focus가 없으면 아무 일도 하지 않습니다', () => {
    expect(() => focusNode(null)).not.toThrow();
    expect(() => focusNode({})).not.toThrow();
    expect(() => focusNode({ focus: 'no' })).not.toThrow();
  });
});

describe('goBackOr', () => {
  beforeEach(() => jest.clearAllMocks());
  it('돌아갈 화면이 있으면 뒤로 갑니다', () => {
    mockRouter.canGoBack.mockReturnValue(true);
    goBackOr();
    expect(mockRouter.back).toHaveBeenCalled();
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });
  it('주소로 바로 들어와 돌아갈 화면이 없으면 정해 둔 화면으로 바꿉니다', () => {
    mockRouter.canGoBack.mockReturnValue(false);
    goBackOr();
    expect(mockRouter.replace).toHaveBeenCalledWith('/');
    goBackOr('/library');
    expect(mockRouter.replace).toHaveBeenLastCalledWith('/library');
  });
});
