import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const Form = ({ error }: { error?: string }) => (
  <form className="form">
    <input placeholder="Card number" />
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='24'%3E%3Crect width='40' height='24' fill='%23888'/%3E%3C/svg%3E" />
    {error && <p className="form-error">{error}</p>}
    <Button>Pay</Button>
  </form>
);

const meta = { title: 'Checkout/Payment/Credit card form with the billing address of the company', component: Form } satisfies Meta<typeof Form>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const WithAVeryLongNameThatSaysEverythingAboutTheErrorOfTheBank: Story = { args: { error: 'The bank refused the card.' } };
export const Untouched: Story = { render: () => <p>This story never changes.</p> };
