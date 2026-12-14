import { cp, mkdir } from 'node:fs/promises';

// Stylesheets are not imported from JS, so Vite never emits them. Copy the styles
// folder (minus tests) so relative @imports in index.css still resolve in dist/.
await mkdir(new URL('../dist/', import.meta.url), { recursive: true });
await cp(new URL('../src/styles/', import.meta.url), new URL('../dist/styles/', import.meta.url), {
  recursive: true,
  filter: (source) => !source.endsWith('.test.ts'),
});
