import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { componentCss } from './build/component-css';
import { listEntries } from './scripts/entries.mjs';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as {
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
};

// Every dependency and peer dependency (and their subpaths) stays external, so consumers
// install and tree-shake them once instead of receiving copies inside dist/.
const externalPackages = Object.keys({ ...pkg.dependencies, ...pkg.peerDependencies });
const isExternal = (id: string) =>
  externalPackages.some((name) => id === name || id.startsWith(`${name}/`));

const src = (path: string) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

export default defineConfig({
  plugins: [componentCss()],
  build: {
    target: 'es2022',
    sourcemap: true,
    minify: false,
    emptyOutDir: true,
    cssCodeSplit: true,
    lib: {
      // One entry for the root barrel, plus one per component folder (see scripts/entries.mjs).
      entry: {
        index: src('index.ts'),
        ...Object.fromEntries(
          listEntries(new URL('./src/', import.meta.url)).map((name) => [
            `${name}/index`,
            src(`${name}/index.ts`),
          ]),
        ),
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: isExternal,
      output: {
        // Keep one output file per source module so consumer bundlers shake precisely.
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
});
