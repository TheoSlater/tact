import { copyFile, mkdir } from 'node:fs/promises';

// Stylesheets that are not imported from JS (the tokens) are copied to a stable path.
await mkdir(new URL('../dist/', import.meta.url), { recursive: true });
await copyFile(
  new URL('../src/styles/tokens.css', import.meta.url),
  new URL('../dist/styles.css', import.meta.url),
);
