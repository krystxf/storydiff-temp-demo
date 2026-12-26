import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = { title: 'Shop/Button', component: Button, args: { children: 'Add to cart' } } satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Disabled: Story = { args: { disabled: true, children: 'Sold out' } };
export const AllVariants: Story = {
  render: () => (
    <div>
      <Button>One</Button> <Button quiet>Two</Button>
    </div>
  ),
};
export const SmallVariants: Story = { args: { children: 'Small' } };
