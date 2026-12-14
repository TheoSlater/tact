import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { componentCss } from '../../packages/react/build/component-css';

const libSrc = fileURLToPath(new URL('../../packages/react/src', import.meta.url));

export default defineConfig({
  plugins: [react(), componentCss()],
  resolve: {
    // Develop against library source so edits show up without a build step.
    alias: [
      { find: /^@tact-ui\/react\/styles\.css$/, replacement: `${libSrc}/styles/tokens.css` },
      { find: /^@tact-ui\/react\/(button|theme)$/, replacement: `${libSrc}/$1/index.ts` },
      { find: /^@tact-ui\/react$/, replacement: `${libSrc}/index.ts` },
    ],
  },
});
