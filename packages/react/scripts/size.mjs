// Measures what a consumer ships per public entry (gzip, React excluded; Base UI counts)
// and enforces size-budgets.json. Runs against dist/, so build first.
//
// Checks: each entry stays under its budget; each entry's bundle contains no other entry's
// marker (tree-shaking leaks); the root barrel shakes down to the subpath's size.
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { gzipSync } from 'node:zlib';
import { listEntries } from './entries.mjs';

const { build } = createRequire(import.meta.url)('esbuild');
const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const budgets = JSON.parse(await readFile(new URL('size-budgets.json', root), 'utf8'));

// Each entry measures a consumer importing `use` from the subpath (or the root barrel).
const names = listEntries(new URL('src/', root));
const cases = Object.fromEntries(
  names.map((name) => [name, { file: `${name}/index.js`, use: budgets[name].use }]),
);
cases.root = { file: 'index.js', use: budgets.root.use };

const gzip = (bytes) => gzipSync(bytes, { level: 9 }).length;

async function measure({ file, use }) {
  const source = `export { ${use.join(', ')} } from '${new URL(file, dist).pathname}';`;
  const result = await build({
    stdin: { contents: source, resolveDir: dist.pathname, loader: 'js' },
    bundle: true,
    minify: true,
    format: 'esm',
    write: false,
    // Required to bundle CSS imports. Nothing is written to this path.
    outdir: new URL('.size', root).pathname,
    treeShaking: true,
    loader: { '.css': 'css' },
    external: ['react', 'react/*', 'react-dom', 'react-dom/*'],
    jsx: 'automatic',
  });
  const pick = (ext) =>
    Buffer.concat(result.outputFiles.filter((f) => f.path.endsWith(ext)).map((f) => f.contents));
  const js = pick('.js');
  const css = pick('.css');
  return { js: gzip(js), css: gzip(css), text: js.toString() };
}

const marker = (name) => budgets[name]?.marker ?? (name === 'root' ? null : `tact-${name}`);
const results = {};
for (const [name, spec] of Object.entries(cases)) results[name] = await measure(spec);

const failures = [];
for (const [name, r] of Object.entries(results)) {
  const budget = budgets[name];
  if (!budget) {
    failures.push(`${name}: no budget in size-budgets.json`);
    continue;
  }
  if (r.js > budget.js) failures.push(`${name}: JS ${r.js} B gzip exceeds budget ${budget.js} B`);
  if (r.css > budget.css)
    failures.push(`${name}: CSS ${r.css} B gzip exceeds budget ${budget.css} B`);
  // Tree-shaking: a subpath must not contain another entry's marker. The root uses Button on purpose.
  if (name === 'root') continue;
  for (const other of names) {
    const m = marker(other);
    if (other !== name && m && r.text.includes(m))
      failures.push(`${name}: pulls in ${other} (found "${m}")`);
  }
}
const drift = results.root.js - results.button.js;
if (drift > 64) {
  failures.push(`root barrel adds ${drift} B gzip over the button entry`);
}

const rows = Object.entries(results).map(([name, r]) => {
  const b = budgets[name] ?? {};
  return [name, `${r.js} / ${b.js ?? '-'}`, `${r.css} / ${b.css ?? '-'}`];
});
const width = Math.max(...rows.map((r) => r[0].length));
console.log('entry'.padEnd(width), '  JS gzip  (measured / budget)   CSS gzip');
for (const [name, js, css] of rows) console.log(name.padEnd(width), '  ', js.padEnd(24), css);

if (failures.length) {
  console.error(`\nSize check failed:\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log('\nSize check passed.');
