import type { Meta, StoryObj } from '@storybook/react-vite';
import { CoffeeCard } from './CoffeeCard';

const meta = {
  title: 'Shop/Coffee card',
  component: CoffeeCard,
  args: { name: 'Ethiopia Guji', notes: 'Peach, jasmine and black tea.', price: '€12.50' },
} satisfies Meta<typeof CoffeeCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const JustRoasted: Story = { args: { isFresh: true } };
