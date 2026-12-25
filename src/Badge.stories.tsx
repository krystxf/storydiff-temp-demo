import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta = { title: 'Shop/Badge', component: Badge, args: { children: 'Fresh roast' } } satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Fresh: Story = {};
export const Decaf: Story = { args: { children: 'Decaf' } };
export const Limited: Story = { args: { children: 'Only 12 bags left' } };
