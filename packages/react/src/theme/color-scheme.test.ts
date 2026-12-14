import { describe, expect, it } from 'vitest';
import { applyColorScheme } from './color-scheme';

describe('applyColorScheme', () => {
  it('sets data-theme for explicit schemes', () => {
    const el = document.createElement('div');
    applyColorScheme('dark', el);
    expect(el.getAttribute('data-theme')).toBe('dark');

    applyColorScheme('light', el);
    expect(el.getAttribute('data-theme')).toBe('light');
  });

  it('removes data-theme for system so the OS preference applies', () => {
    const el = document.createElement('div');
    applyColorScheme('dark', el);
    applyColorScheme('system', el);
    expect(el.hasAttribute('data-theme')).toBe(false);
  });
});
