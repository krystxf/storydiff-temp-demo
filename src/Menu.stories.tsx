import type { Meta, StoryObj } from '@storybook/react-vite';

const coffees = ['Ethiopia Guji', 'Kenya Nyeri', 'Colombia Huila', 'Brazil Cerrado', 'Rwanda Huye', 'Peru Cusco'];

const Menu = ({ rows, title }: { rows: number; title: string }) => (
  <main style={{ padding: 24, maxWidth: 900 }}>
    <h1 className="menu-title">{title}</h1>
    <ul className="menu">
      {Array.from({ length: rows }, (_, i) => (
        <li key={i} className="menu-row">
          <span>{i + 1}. {coffees[i % coffees.length]}</span>
          <strong>€{(9 + (i % 7) * 0.5).toFixed(2)}</strong>
        </li>
      ))}
    </ul>
  </main>
);

const meta = { title: 'Shop/Pages/Menu', component: Menu, args: { rows: 8, title: 'Our coffee' } } satisfies Meta<typeof Menu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Short: Story = {};
export const VeryLong: Story = { args: { rows: 60 } };
