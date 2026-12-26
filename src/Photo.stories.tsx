import { useEffect, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = { title: 'Shop/Photo' } satisfies Meta;
export default meta;

/** As detailed as a photo: every pixel has a colour of its own. */
const Photo = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const context = ref.current?.getContext('2d');
    if (!context) return;
    const image = context.createImageData(2400, 2400);
    for (let i = 0; i < image.data.length; i++) image.data[i] = i % 4 === 3 ? 255 : Math.random() * 255;
    context.putImageData(image, 0, 0);
  }, []);
  return <canvas ref={ref} width={2400} height={2400} style={{ display: 'block', height: 1200, width: 1200 }} />;
};
export const Beans: StoryObj = { render: () => <Photo /> };
