import { fireEvent, render, screen } from '@testing-library/react-native';

import { ChoiceButton } from './ChoiceButton';

const CHOICES = [{ value: 'default', label: '담은 순서' }, { value: 'title', label: '가나다순' }] as const;

describe('ChoiceButton', () => {
  it('단추에 지금 값을 보이고, 창에서 고르면 그 값을 알리고 닫습니다', async () => {
    const onChange = jest.fn();
    await render(<ChoiceButton name="정렬" value="default" choices={CHOICES} onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: '정렬: 담은 순서' }));
    await fireEvent.press(screen.getByRole('button', { name: '가나다순' }));
    expect(onChange).toHaveBeenCalledWith('title');
    expect(screen.queryByRole('button', { name: '가나다순' })).toBeNull();
  });
});
