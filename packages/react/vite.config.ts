import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const isExternal = (id: string) =>
  id === 'react' || id === 'react-dom' || id.startsWith('react/') || id.startsWith('react-dom/');

export default defineConfig({
  build: {
    target: 'es2022',
    sourcemap: true,
    minify: false,
    emptyOutDir: true,
    lib: {
      entry: { index: fileURLToPath(new URL('./src/index.ts', import.meta.url)) },
      formats: ['es'],
    },
    rollupOptions: {
      // React is a peer dependency and is never bundled.
      external: isExternal,
      output: {
        // One output file per source module keeps consumer tree shaking precise.
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
});
