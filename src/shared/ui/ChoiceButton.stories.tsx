import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import { ChoiceButton } from './ChoiceButton';

const meta: Meta<typeof ChoiceButton> = {
  title: 'shared/ChoiceButton',
  component: ChoiceButton,
  args: { name: '정렬', value: 'title', choices: [{ value: 'default', label: '담은 순서' }, { value: 'title', label: '가나다순' }], onChange: fn() },
};
export default meta;

type Story = StoryObj<typeof ChoiceButton>;
export const Default: Story = {};
