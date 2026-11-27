import { render, screen } from '@testing-library/react-native';

import { IconButton } from './IconButton';

describe('IconButton', () => {
  it('글자 배지(예: 한 곡 반복의 1)는 버튼 이름에도 들어가 보이는 글자와 이름이 어긋나지 않습니다(WCAG 2.5.3)', async () => {
    await render(<IconButton icon="repeat" label="한 곡 반복" badge="1" onPress={() => undefined} />);
    expect(screen.getByRole('button', { name: '한 곡 반복 1' })).toBeTruthy();
  });

  it('기호 배지(•)는 이름에 넣지 않습니다', async () => {
    await render(<IconButton icon="shuffle" label="셔플 켜짐" badge="•" onPress={() => undefined} />);
    expect(screen.getByRole('button', { name: '셔플 켜짐' })).toBeTruthy();
  });
});
