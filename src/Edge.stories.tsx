import { createPortal } from 'react-dom';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = { title: 'Edge/Layout' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const HeadingFirst: Story = {
  render: () => (
    <>
      <h1>Our coffees</h1>
      <p>Roasted on Friday.</p>
    </>
  ),
};

export const ButtonWithDialog: Story = {
  render: () => (
    <>
      <button className="button">Open the cart</button>
      {createPortal(
        <div role="dialog" aria-label="Cart" className="card" style={{ left: 200, position: 'fixed', top: 120 }}>
          <h3>Two coffees</h3>
        </div>,
        document.body,
      )}
    </>
  ),
};

export const BadgeOnTheCorner: Story = {
  render: () => (
    <div className="card" style={{ position: 'relative' }}>
      <h3>Cart</h3>
      <span style={{ background: 'seagreen', borderRadius: 12, height: 24, left: -12, position: 'absolute', top: -12, width: 24 }} />
    </div>
  ),
};

export const QuiteWide: Story = {
  render: () => (
    <div style={{ display: 'flex', width: 3000 }}>
      {Array.from({ length: 30 }, (_, i) => (
        <div key={i} style={{ background: i === 28 ? 'crimson' : i % 2 ? 'var(--line)' : 'var(--card)', flex: '0 0 100px', height: 60 }}>
          {i + 1}
        </div>
      ))}
    </div>
  ),
};

const price = (coffee: string) => (coffee === 'Ethiopia Guji' ? '€12.50' : undefined);
export const StartsToThrow: Story = {
  render: () => <p style={{ margin: 0 }}>{price('Kenya Kiambu')!.toUpperCase()}</p>,
};

export const SpecialName: Story = {
  name: 'A | pipe, <b>tag</b>, `code`, *stars* & [link](x)',
  render: () => <span className="badge">Very special</span>,
};

export const SmallVariants: Story = { render: () => <button className="button">Tiny</button> };

export const TextInput: Story = { render: () => <input aria-label="Name" defaultValue="Grace" autoFocus /> };
