import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = { title: 'Odd/Hang' } satisfies Meta;
export default meta;

const Endless = () => {
  while (Date.now() > 0);
  return <p>Never here</p>;
};
export const EndlessLoop: StoryObj = { render: () => <Endless /> };
