import type { Meta, StoryObj } from '@storybook/react-vite';
import { Voucher } from './Voucher';

const meta = { title: 'Checkout/Voucher', component: Voucher, args: { code: 'ESPRESSO10' } } satisfies Meta<typeof Voucher>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
