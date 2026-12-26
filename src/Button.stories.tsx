import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = { title: 'Shop/Button', component: Button, args: { children: 'Add to cart' } } satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Busy: Story = { args: { disabled: true, children: 'Adding…' } };
