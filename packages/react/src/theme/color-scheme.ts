export type ColorScheme = 'light' | 'dark' | 'system';

/**
 * Sets the color scheme on an element by toggling `data-theme`.
 * `system` removes the attribute so the stylesheet follows `prefers-color-scheme`.
 * This is plain DOM work: no provider, no React state, no re-render.
 */
export function applyColorScheme(
  scheme: ColorScheme,
  element: HTMLElement = document.documentElement,
): void {
  if (scheme === 'system') {
    element.removeAttribute('data-theme');
  } else {
    element.setAttribute('data-theme', scheme);
  }
}
