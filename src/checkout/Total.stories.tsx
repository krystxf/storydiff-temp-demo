import type { Meta, StoryObj } from '@storybook/react-vite';
import { Total } from './Total';

const meta = { title: 'Checkout/Total', component: Total, args: { sum: '€25.00' } } satisfies Meta<typeof Total>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
