import type { Preview } from '@storybook/react-vite';
import '../src/shop.css';

// storydiff opens every story once per theme, with ?globals=theme:light and theme:dark.
const preview: Preview = {
  initialGlobals: { theme: 'light' },
  globalTypes: {
    theme: { toolbar: { title: 'Theme', items: ['light', 'dark'], dynamicTitle: true } },
  },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.dataset.theme = globals.theme;
      return <Story />;
    },
  ],
};
export default preview;
