import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = { title: 'Odd/Stories' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const Broken = (): never => {
  throw new Error('No price for the coffee "Ethiopia Guji"');
};
export const ThrowsOnRender: Story = { render: () => <Broken /> };

export const PlayFunctionFails: Story = {
  render: () => <button className="button">Add to cart</button>,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toHaveTextContent('Remove');
  },
};

export const PlayFunctionNeverEnds: Story = {
  render: () => <button className="button">Waiting</button>,
  play: () => new Promise<void>(() => {}),
};

export const CssSpinner: Story = {
  render: () => (
    <>
      <style>{'@keyframes turn { to { transform: rotate(360deg) } }'}</style>
      <div className="spinner" style={{ animation: 'turn 1s linear infinite', border: '6px solid var(--line)', borderRadius: '50%', borderTopColor: 'var(--accent)', height: 60, width: 60 }} />
    </>
  ),
};

export const SvgSpinner: Story = {
  render: () => (
    <svg width="80" height="80" viewBox="0 0 80 80">
      <g>
        <path d="M40 10 A30 30 0 0 1 70 40" fill="none" stroke="var(--accent)" strokeWidth="8" />
        <animateTransform attributeName="transform" type="rotate" from="0 40 40" to="360 40 40" dur="1.3s" repeatCount="indefinite" />
      </g>
    </svg>
  ),
};

export const Tall: Story = {
  render: () => (
    <ol style={{ margin: 0 }}>
      {Array.from({ length: 600 }, (_, i) => (
        <li key={i} style={{ height: 30 }}>
          Row {i + 1}
        </li>
      ))}
    </ol>
  ),
};

export const Wide: Story = {
  render: () => (
    <div style={{ display: 'flex', width: 8000 }}>
      {Array.from({ length: 80 }, (_, i) => (
        <div key={i} style={{ background: i % 2 ? 'var(--line)' : 'var(--card)', flex: '0 0 100px', height: 60 }}>
          {i + 1}
        </div>
      ))}
    </div>
  ),
};

export const Tiny: Story = { render: () => <i style={{ background: 'var(--accent)', display: 'block', height: 4, width: 4 }} /> };

export const Empty: Story = { render: () => <></> };

export const Dialog: Story = {
  render: () =>
    createPortal(
      <div style={{ alignItems: 'center', background: '#0008', display: 'flex', inset: 0, justifyContent: 'center', position: 'fixed' }}>
        <div role="dialog" aria-label="Cart" className="card">
          <h3>Your cart is empty</h3>
          <button className="button">Close</button>
        </div>
      </div>,
      document.body,
    ),
};

export const MissingFont: Story = {
  render: () => (
    <>
      <style>{"@font-face { font-family: Gone; src: url('https://storydiff-font.invalid/gone.woff2') }"}</style>
      <p style={{ fontFamily: 'Gone, Georgia, serif', fontSize: 24 }}>A font that does not load</p>
    </>
  ),
};

export const MissingImage: Story = {
  render: () => <img src="https://storydiff-image.invalid/coffee.png" alt="A cup of coffee" width="240" height="120" />,
};

export const HangingImage: Story = {
  render: () => <img src="http://10.255.255.1/coffee.png" alt="A cup of tea" width="240" height="120" />,
};

const Late = () => {
  const [items, setItems] = useState<string[]>([]);
  useEffect(() => {
    const timer = setTimeout(() => setItems(['Peach', 'Jasmine', 'Black tea']), 1500);
    return () => clearTimeout(timer);
  }, []);
  return items.length ? <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul> : <p>Loading…</p>;
};
export const LoadsLate: Story = { render: () => <Late /> };
