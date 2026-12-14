/** Color scheme a subtree renders in. `system` follows `prefers-color-scheme`. */
export type ColorScheme = 'light' | 'dark' | 'system';

/** Every color token a theme can override. Names map to `--tact-color-<kebab-name>`. */
export const colorTokens = [
  'background',
  'surface',
  'surfaceRaised',
  'foreground',
  'muted',
  'border',
  'borderStrong',
  'primary',
  'primaryForeground',
  'accent',
  'danger',
  'dangerForeground',
  'success',
  'warning',
  'hover',
  'active',
  'disabled',
  'overlay',
] as const;

export type ColorToken = (typeof colorTokens)[number];

export type RadiusToken = 'sm' | 'md' | 'lg';

/** A single value applies to both schemes; `{ light, dark }` picks one per scheme. */
export type ColorValue = string | { light: string; dark: string };

export type ThemeOverrides = {
  colors?: Partial<Record<ColorToken, ColorValue>>;
  radius?: Partial<Record<RadiusToken, string>>;
  fontFamily?: string;
};
