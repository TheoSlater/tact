import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const libSrc = fileURLToPath(new URL('../../packages/react/src', import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Develop against library source so edits show up without a build step.
    alias: [
      { find: '@tact-ui/react/styles.css', replacement: `${libSrc}/styles/index.css` },
      { find: '@tact-ui/react', replacement: `${libSrc}/index.ts` },
    ],
  },
});
