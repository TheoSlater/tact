import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import { PortalContainerContext } from '../internal/portal-context.js';
import { themeStyle } from './style.js';
import type { ColorScheme, ThemeOverrides } from './types.js';

export type ThemeProviderProps = {
  children: ReactNode;
  /** Controlled scheme. Omit to let the provider manage it. */
  scheme?: ColorScheme | undefined;
  /** Initial scheme when uncontrolled. @default 'system' */
  defaultScheme?: ColorScheme | undefined;
  onSchemeChange?: ((scheme: ColorScheme) => void) | undefined;
  /** localStorage key that persists an uncontrolled scheme between visits. */
  storageKey?: string | undefined;
  /** Token overrides for this subtree. */
  theme?: ThemeOverrides | undefined;
};

export type ColorSchemeContextValue = {
  /** The scheme the user chose, which may be `system`. */
  scheme: ColorScheme;
  /** The scheme actually rendered, after resolving `system`. */
  resolvedScheme: 'light' | 'dark';
  setScheme: (scheme: ColorScheme) => void;
};

const ColorSchemeContext = createContext<ColorSchemeContextValue | null>(null);

const DARK_QUERY = '(prefers-color-scheme: dark)';
const SCHEMES: readonly ColorScheme[] = ['light', 'dark', 'system'];

function subscribeToSystemScheme(onChange: () => void) {
  const query = window.matchMedia(DARK_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

const getSystemIsDark = () => window.matchMedia(DARK_QUERY).matches;
const getServerSystemIsDark = () => false;

// Stored scheme is an external store. Writes notify same-tab listeners, and the storage
// event covers other tabs. Server and first client render both use the default, so
// hydration matches; the stored value applies right after.
const storageListeners = new Set<() => void>();

function subscribeToStorage(onChange: () => void) {
  storageListeners.add(onChange);
  window.addEventListener('storage', onChange);
  return () => {
    storageListeners.delete(onChange);
    window.removeEventListener('storage', onChange);
  };
}

// Session fallback for when localStorage throws (sandboxed iframes, blocked or full storage).
// Keeps a chosen scheme applied for this page even when it cannot be persisted.
const sessionSchemes = new Map<string, ColorScheme>();

function readStoredScheme(key: string): ColorScheme | null {
  try {
    const stored = window.localStorage.getItem(key);
    return SCHEMES.find((s) => s === stored) ?? null;
  } catch {
    return sessionSchemes.get(key) ?? null;
  }
}

function writeStoredScheme(key: string, scheme: ColorScheme) {
  sessionSchemes.set(key, scheme);
  try {
    window.localStorage.setItem(key, scheme);
  } catch {
    // Persistence is unavailable. The session fallback above still applies the scheme.
  }
  for (const listener of storageListeners) listener();
}

/**
 * Optional. Components render with the default light and dark tokens without it.
 * Use it to choose a color scheme, persist it, or override tokens for part of the page.
 */
export function ThemeProvider({
  children,
  scheme: controlled,
  defaultScheme = 'system',
  onSchemeChange,
  storageKey,
  theme,
}: ThemeProviderProps) {
  const storedScheme = useSyncExternalStore(
    useCallback(
      (onChange: () => void) => (storageKey ? subscribeToStorage(onChange) : () => {}),
      [storageKey],
    ),
    useCallback(
      () => (storageKey ? (readStoredScheme(storageKey) ?? defaultScheme) : defaultScheme),
      [storageKey, defaultScheme],
    ),
    () => defaultScheme,
  );

  const [memoryScheme, setMemoryScheme] = useState<ColorScheme | null>(null);
  const uncontrolled = storageKey ? storedScheme : (memoryScheme ?? defaultScheme);
  const scheme = controlled ?? uncontrolled;

  const systemIsDark = useSyncExternalStore(
    subscribeToSystemScheme,
    getSystemIsDark,
    getServerSystemIsDark,
  );
  const resolvedScheme = scheme === 'system' ? (systemIsDark ? 'dark' : 'light') : scheme;

  const setScheme = useCallback(
    (next: ColorScheme) => {
      if (controlled === undefined) {
        if (storageKey) writeStoredScheme(storageKey, next);
        else setMemoryScheme(next);
      }
      onSchemeChange?.(next);
    },
    [controlled, storageKey, onSchemeChange],
  );

  const contextValue = useMemo(
    () => ({ scheme, resolvedScheme, setScheme }),
    [scheme, resolvedScheme, setScheme],
  );

  // Overlays portal into this element so their colors and overrides match the subtree.
  const [portalContainer, setPortalContainer] = useState<HTMLDivElement | null>(null);

  // `display: contents` keeps the provider out of layout. The data-theme attribute scopes
  // light-dark() and the token overrides to this subtree.
  return (
    <ColorSchemeContext.Provider value={contextValue}>
      <PortalContainerContext.Provider value={portalContainer}>
        <div
          ref={setPortalContainer}
          data-theme={scheme === 'system' ? undefined : scheme}
          style={{ display: 'contents', ...themeStyle(theme) }}
        >
          {children}
        </div>
      </PortalContainerContext.Provider>
    </ColorSchemeContext.Provider>
  );
}

/** Reads and changes the color scheme. Must be used inside a `ThemeProvider`. */
export function useColorScheme(): ColorSchemeContextValue {
  const value = useContext(ColorSchemeContext);
  if (!value) throw new Error('useColorScheme must be used inside <ThemeProvider>.');
  return value;
}
