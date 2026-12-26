import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import App from './App';

it('renders the starter with the counter at zero', () => {
  const html = renderToStaticMarkup(<App />);

  expect(html).toContain('Vite + React');
  expect(html).toContain('count is 0');
});
