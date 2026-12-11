import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        button: resolve(__dirname, 'src/button/index.ts'),
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', /^@base-ui\/react\//],
      output: { assetFileNames: (asset) => asset.name?.endsWith('.css') ? 'button.css' : 'assets/[name][extname]' },
    },
  },
});
