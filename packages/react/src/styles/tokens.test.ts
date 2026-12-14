// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8');

// Read every `--tact-*: value;` declaration from tokens.css.
const declarations = [...css.matchAll(/(--tact-[\w-]+)\s*:\s*([^;]+);/g)].map((m) => ({
  name: m[1] ?? '',
  value: (m[2] ?? '').trim(),
}));

describe('design tokens', () => {
  it('declares tokens', () => {
    expect(declarations.length).toBeGreaterThan(50);
  });

  it('gives every color a light and a dark value via light-dark()', () => {
    const offenders = declarations
      .filter((d) => d.name.startsWith('--tact-color-'))
      .filter((d) => !d.value.startsWith('light-dark(') && !d.value.startsWith('var('))
      .map((d) => d.name);
    expect(offenders).toEqual([]);
  });

  it('keeps motion tokens in the documented transform/opacity budget', () => {
    const motion = declarations.filter((d) => d.name.startsWith('--tact-duration-'));
    expect([...new Set(motion.map((d) => d.name))]).toEqual([
      '--tact-duration-fast',
      '--tact-duration-base',
      '--tact-duration-slow',
    ]);
  });
});
