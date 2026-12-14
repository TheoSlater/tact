// Measures what a consumer ships for each public entry and enforces size-budgets.json.
// Runs against dist/, so build first. React is external; everything else (Base UI included) counts.
import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';

const dist = new URL('../dist/', import.meta.url);
const budgets = JSON.parse(
  await readFile(new URL('../size-budgets.json', import.meta.url), 'utf8'),
);

const cases = {
  button: `export { Button } from '${new URL('button/index.js', dist).pathname}';`,
  'button (root import)': `export { Button } from '${new URL('index.js', dist).pathname}';`,
  theme: `export { ThemeProvider } from '${new URL('theme/index.js', dist).pathname}';`,
};

const gzip = (bytes) => gzipSync(bytes, { level: 9 }).length;

async function measure(source) {
  const result = await build({
    stdin: { contents: source, resolveDir: dist.pathname, loader: 'js' },
    bundle: true,
    minify: true,
    format: 'esm',
    write: false,
    // Required to bundle CSS imports. Nothing is written to this path.
    outdir: new URL('../.size', import.meta.url).pathname,
    treeShaking: true,
    loader: { '.css': 'css' },
    external: ['react', 'react/*', 'react-dom', 'react-dom/*'],
    jsx: 'automatic',
  });
  const text = (ext) => result.outputFiles.filter((f) => f.path.endsWith(ext));
  const js = Buffer.concat(text('.js').map((f) => f.contents));
  const css = Buffer.concat(text('.css').map((f) => f.contents));
  return { js: gzip(js), css: gzip(css), jsText: js.toString() };
}

const results = {};
for (const [name, source] of Object.entries(cases)) results[name] = await measure(source);

const failures = [];
const rows = [];

for (const [name, { js, css }] of Object.entries(results)) {
  const budget = budgets[name];
  const jsCell = budget ? `${js} / ${budget.js}` : `${js}`;
  const cssCell = budget ? `${css} / ${budget.css}` : `${css}`;
  rows.push([name, jsCell, cssCell]);
  if (!budget) continue;
  if (js > budget.js) failures.push(`${name}: JS ${js} B gzip exceeds budget ${budget.js} B`);
  if (css > budget.css) failures.push(`${name}: CSS ${css} B gzip exceeds budget ${budget.css} B`);
}

// Tree-shaking: importing Button must not drag in the theme provider.
if (results.button.jsText.includes('data-theme')) {
  failures.push('button: theme code leaked into the Button bundle');
}

// Root barrel must shake down to the same Button code as the subpath.
const drift = results['button (root import)'].js - results.button.js;
if (drift > 64) failures.push(`root import adds ${drift} B gzip over the button subpath`);

const width = Math.max(...rows.map((r) => r[0].length));
console.log('entry'.padEnd(width), '  JS gzip (B)  CSS gzip (B)  [measured / budget]');
for (const [name, js, css] of rows) console.log(name.padEnd(width), '  ', js.padEnd(12), css);

if (failures.length) {
  console.error(`\nSize check failed:\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log('\nSize check passed.');
