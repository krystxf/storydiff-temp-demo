import type { Meta, StoryObj } from '@storybook/react-vite';
import { Price } from './Price';

const meta = { title: 'Shop/Price', component: Price, args: { amount: '€12.50' } } satisfies Meta<typeof Price>;
export default meta
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OnSale: Story = { args: { was: '€15.00' } };
export const Broken: Story = { args: { amount: 
