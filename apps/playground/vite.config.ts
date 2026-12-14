import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { componentCss } from '../../packages/react/build/component-css';
import { listEntries } from '../../packages/react/scripts/entries.mjs';

const libSrc = fileURLToPath(new URL('../../packages/react/src', import.meta.url));

export default defineConfig({
  plugins: [react(), componentCss()],
  resolve: {
    // Develop against library source so edits show up without a build step.
    alias: [
      { find: /^@tact-ui\/react\/styles\.css$/, replacement: `${libSrc}/styles/tokens.css` },
      ...listEntries(new URL('../../packages/react/src/', import.meta.url)).map((name) => ({
        find: new RegExp(`^@tact-ui/react/${name}$`),
        replacement: `${libSrc}/${name}/index.ts`,
      })),
      { find: /^@tact-ui\/react$/, replacement: `${libSrc}/index.ts` },
    ],
  },
});
