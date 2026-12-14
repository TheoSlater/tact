// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { colorTokens } from '../theme/types.js';

const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8');

// Read every `--tact-*: value;` declaration from tokens.css.
const declarations = [...css.matchAll(/(--tact-[\w-]+)\s*:\s*([^;]+);/g)].map((m) => ({
  name: m[1] ?? '',
  value: (m[2] ?? '').trim(),
}));

describe('design tokens', () => {
  it('defines every color a theme can override', () => {
    const names = new Set(declarations.map((d) => d.name));
    const missing = colorTokens
      .map((t) => `--tact-color-${t.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`)
      .filter((name) => !names.has(name));
    expect(missing).toEqual([]);
  });

  it('gives every color a light and a dark value via light-dark()', () => {
    const offenders = declarations
      .filter((d) => d.name.startsWith('--tact-color-'))
      .filter((d) => !d.value.startsWith('light-dark(') && !d.value.startsWith('var('))
      .map((d) => d.name);
    expect(offenders).toEqual([]);
  });

  it('declares the motion durations components rely on', () => {
    const motion = declarations.filter((d) => d.name.startsWith('--tact-duration-'));
    expect([...new Set(motion.map((d) => d.name))]).toEqual([
      '--tact-duration-fast',
      '--tact-duration-base',
      '--tact-duration-slow',
    ]);
  });
});
