import type { CSSProperties } from 'react';
import type { ThemeOverrides } from './types.js';

const kebab = (name: string) => name.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

/**
 * Converts theme overrides into CSS custom properties for a subtree.
 * Only overridden tokens are emitted, so everything else keeps its defaults.
 */
export function themeStyle(theme: ThemeOverrides | undefined): CSSProperties | undefined {
  if (!theme) return undefined;

  const vars: Record<string, string> = {};

  for (const [token, value] of Object.entries(theme.colors ?? {})) {
    if (value === undefined) continue;
    vars[`--tact-color-${kebab(token)}`] =
      typeof value === 'string' ? value : `light-dark(${value.light}, ${value.dark})`;
  }

  for (const [size, value] of Object.entries(theme.radius ?? {})) {
    if (value !== undefined) vars[`--tact-radius-${size}`] = value;
  }

  if (theme.fontFamily !== undefined) vars['--tact-font-family'] = theme.fontFamily;

  return vars as CSSProperties;
}
