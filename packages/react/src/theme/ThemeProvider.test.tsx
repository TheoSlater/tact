import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { themeStyle } from './style.js';
import { ThemeProvider, useColorScheme } from './ThemeProvider.js';

function SchemeProbe() {
  const { scheme, resolvedScheme, setScheme } = useColorScheme();
  return (
    <div>
      <output data-testid="state">{`${scheme}:${resolvedScheme}`}</output>
      <button type="button" onClick={() => setScheme('dark')}>
        dark
      </button>
    </div>
  );
}

describe('ThemeProvider', () => {
  it('defaults to system and renders no data-theme attribute', () => {
    const { container } = render(
      <ThemeProvider>
        <SchemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('state')).toHaveTextContent('system:light');
    expect(container.querySelector('[data-theme]')).toBeNull();
  });

  it('sets data-theme when the scheme changes', () => {
    const { container } = render(
      <ThemeProvider>
        <SchemeProbe />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'dark' }));

    expect(screen.getByTestId('state')).toHaveTextContent('dark:dark');
    expect(container.querySelector('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  });

  it('persists an uncontrolled scheme under storageKey', () => {
    const { unmount } = render(
      <ThemeProvider storageKey="tact-test">
        <SchemeProbe />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'dark' }));
    expect(window.localStorage.getItem('tact-test')).toBe('dark');
    unmount();

    render(
      <ThemeProvider storageKey="tact-test">
        <SchemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('state')).toHaveTextContent('dark:dark');
  });

  it('ignores invalid stored values', () => {
    window.localStorage.setItem('tact-test', 'purple');
    render(
      <ThemeProvider storageKey="tact-test">
        <SchemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('state')).toHaveTextContent('system:light');
  });

  it('is controlled when scheme is passed, and reports changes', () => {
    const onSchemeChange = vi.fn();
    const { container, rerender } = render(
      <ThemeProvider scheme="light" onSchemeChange={onSchemeChange}>
        <SchemeProbe />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'dark' }));

    expect(onSchemeChange).toHaveBeenCalledWith('dark');
    // The parent owns the value, so it stays light until it changes the prop.
    expect(container.querySelector('[data-theme]')).toHaveAttribute('data-theme', 'light');

    rerender(
      <ThemeProvider scheme="dark" onSchemeChange={onSchemeChange}>
        <SchemeProbe />
      </ThemeProvider>,
    );
    expect(container.querySelector('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  });

  it('resolves system to dark when the OS prefers dark and follows changes', () => {
    let listener: (() => void) | undefined;
    let dark = true;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      get matches() {
        return dark;
      },
      media: query,
      addEventListener: (_: string, cb: () => void) => {
        listener = cb;
      },
      removeEventListener: vi.fn(),
    }));

    render(
      <ThemeProvider>
        <SchemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('state')).toHaveTextContent('system:dark');

    dark = false;
    act(() => listener?.());
    expect(screen.getByTestId('state')).toHaveTextContent('system:light');
  });

  it('throws a clear error when the hook is used outside the provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<SchemeProbe />)).toThrow(/inside <ThemeProvider>/);
    spy.mockRestore();
  });
});

describe('themeStyle', () => {
  it('returns undefined when there are no overrides', () => {
    expect(themeStyle(undefined)).toBeUndefined();
  });

  it('maps colors, radius and font family to CSS variables', () => {
    expect(
      themeStyle({
        colors: {
          accent: { light: '#0a0', dark: '#0f0' },
          primary: '#123456',
          surfaceRaised: '#eee',
        },
        radius: { md: '12px' },
        fontFamily: 'Inter, sans-serif',
      }),
    ).toEqual({
      '--tact-color-accent': 'light-dark(#0a0, #0f0)',
      '--tact-color-primary': '#123456',
      '--tact-color-surface-raised': '#eee',
      '--tact-radius-md': '12px',
      '--tact-font-family': 'Inter, sans-serif',
    });
  });
});

describe('ThemeProvider with blocked storage', () => {
  it('still applies a chosen scheme when localStorage throws', () => {
    const broken = () => {
      throw new Error('blocked');
    };
    // Restore only these spies: restoreAllMocks would also undo the shared matchMedia stub.
    const getItem = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(broken);
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(broken);
    try {
      render(
        <ThemeProvider storageKey="tact-blocked">
          <SchemeProbe />
        </ThemeProvider>,
      );
      fireEvent.click(screen.getByRole('button', { name: 'dark' }));
      expect(screen.getByTestId('state')).toHaveTextContent('dark:dark');
    } finally {
      getItem.mockRestore();
      setItem.mockRestore();
    }
  });
});

describe('ThemeProvider hydration', () => {
  it('hydrates server markup without a mismatch when a scheme is stored', async () => {
    window.localStorage.setItem('tact-hydrate', 'dark');
    const { renderToString } = await import('react-dom/server');
    const { hydrateRoot } = await import('react-dom/client');
    const { act } = await import('react');

    // The server has no localStorage, so it renders the default.
    const html = renderToString(
      <ThemeProvider storageKey="tact-hydrate">
        <SchemeProbe />
      </ThemeProvider>,
    );
    expect(html).toContain('system:light');

    const container = document.createElement('div');
    container.innerHTML = html;
    document.body.append(container);
    const errors: unknown[] = [];
    const spy = vi.spyOn(console, 'error').mockImplementation((...args) => errors.push(args));

    await act(async () => {
      hydrateRoot(
        container,
        <ThemeProvider storageKey="tact-hydrate">
          <SchemeProbe />
        </ThemeProvider>,
      );
    });

    spy.mockRestore();
    expect(errors).toEqual([]);
    expect(container.querySelector('[data-testid="state"]')).toHaveTextContent('dark:dark');
    container.remove();
  });
});
