# Tact

**Designed to be felt.**

Tact is a React component library workspace. The package source lives in `packages/react`; `apps/playground` is an internal development playground for viewing and testing components. It uses workspace imports and Vite HMR and is not a public website.

## Commands

- `pnpm install`
- `pnpm dev` — start the internal playground
- `pnpm typecheck`
- `pnpm build`
- `pnpm bench`
- `pnpm bench:bundle`
- `pnpm bench:render`
- `pnpm bench:check`

The package is `@tact-ui/react`. React and React DOM are peer dependencies. Static component styles use `--tact-*` variables and the `tact.components` cascade layer. See [performance methodology](docs/performance.md).

## Themes and styling

Import `@tact-ui/react/styles.css` and `@tact-ui/react/button.css`. Button works without a provider. `createTheme()` returns a fresh object with defaults merged with the supplied partial configuration:

```tsx
import { createTheme, ThemeProvider } from '@tact-ui/react';

export const theme = createTheme({
  colors: { primary: '#6366f1' },
  radius: { md: 8 },
  colorSchemes: {
    dark: { colors: { background: '#101010', foreground: '#fafafa' } },
  },
});

<ThemeProvider theme={theme} defaultMode="system"><App /></ThemeProvider>
```

`ThemeProvider` scopes variables to its children and supports `mode` (controlled), `defaultMode` (uncontrolled), `onModeChange`, and optional `storageKey`. `useTheme()` reads the active theme; `useColorScheme()` returns `mode`, `resolvedMode`, and `setMode()`. System mode follows `prefers-color-scheme` after mount. The provider currently uses a `display: contents` scope element; portal content rendered outside that scope must be placed in the same scope or styled using the public CSS variables and `data-tact-color-scheme` attribute.

Button supports typed `components.Button.defaultProps`, `components.Button.styleOverrides.root`, and an `sx` object or theme callback. Numeric values are pixels except unitless CSS properties and z-index. Nested selectors and `@media` rules are supported. Ordinary CSS remains available:

```css
:root { --tact-color-primary: #6366f1; --tact-radius-md: 8px; }
[data-tact-color-scheme="dark"] { --tact-color-background: #101010; }
```

Default Button CSS is static. Explicit sx and shared Button overrides use deterministic generated CSS rules in `tact.theme`; rules are installed in the document head on the client and deduplicated by value for the page lifetime. Consequently sx rules are not extracted into server HTML and dynamic unique sx values remain in the stylesheet until page unload. Use CSS variables for scheme-dependent callback values. For SSR, import both stylesheets in the app's global stylesheet and set `data-tact-color-scheme` on the server rendered scope to avoid an initial light/dark mismatch; system resolution requires the client. No zero-flash guarantee is made.

Layers are ordered `tact.tokens`, `tact.components`, `tact.theme`, `tact.utilities`. Unlayered consumer CSS outranks layered rules; Tailwind utilities in a later utilities layer override Tact defaults. sx rules in the theme layer beat Tact defaults but may be overridden by later layers or unlayered CSS. Native inline `style` wins over stylesheet declarations. Tailwind is not a Tact dependency. The playground demonstrates scheme controls and CSS, sx, and theme customization.

Emotion was not added: the current package has no SSR extraction pipeline, while a client-injected rule mechanism keeps the default Button path free of generated styling and new dependencies. This tradeoff means sx needs client-side document injection and is unsuitable for strict CSP without allowing inline style elements. See benchmark commands above for package measurements; rendering remains informational.
