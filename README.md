# Tact

Lightweight, tree-shakeable React UI components with CSS-variable theming.

## Layout

| Path              | Purpose                                                              |
| ----------------- | -------------------------------------------------------------------- |
| `packages/react`  | `@tact-ui/react`, the published library                              |
| `apps/playground` | Local app for developing and seeing components (uses library source) |

## Commands

| Command                       | What it does                               |
| ----------------------------- | ------------------------------------------ |
| `pnpm install`                | Install the workspace                      |
| `pnpm dev`                    | Run the playground                         |
| `pnpm test`                   | Run library tests (Vitest + jsdom)         |
| `pnpm lint` / `pnpm lint:fix` | Biome lint and format                      |
| `pnpm typecheck`              | TypeScript across packages                 |
| `pnpm build`                  | Build the library to `packages/react/dist` |
| `pnpm check:package`          | `publint` and `attw` on the packed package |
| `pnpm check`                  | All of the above, the same as CI           |

## Usage

Import what you use. Each entry point is separate, so unused code never reaches your bundle.

```tsx
import '@tact-ui/react/styles.css';
import { Button } from '@tact-ui/react/button';
import { ThemeProvider, useColorScheme } from '@tact-ui/react/theme';

export function App() {
  return (
    <ThemeProvider storageKey="app-scheme">
      <main
        style={{
          background: 'var(--tact-color-background)',
          color: 'var(--tact-color-foreground)',
        }}
      >
        <Button>Save</Button>
        <Button variant="danger" size="lg">
          Delete
        </Button>
      </main>
    </ThemeProvider>
  );
}
```

| Entry                       | Exports                                                           |
| --------------------------- | ----------------------------------------------------------------- |
| `@tact-ui/react/styles.css` | Design tokens (`--tact-*`). Import once.                          |
| `@tact-ui/react/button`     | `Button`, `ButtonProps`, `ButtonVariant`, `ButtonSize`            |
| `@tact-ui/react/theme`      | `ThemeProvider`, `useColorScheme`, color and theme types          |
| `@tact-ui/react`            | Everything above. Tree-shakes to the same output as the subpaths. |

`ThemeProvider` is optional. Without it, components use the default light and dark tokens.

## Theming

| Need                       | How                                                                |
| -------------------------- | ------------------------------------------------------------------ |
| Follow the OS              | Default. Nothing to configure.                                     |
| Pick a scheme              | `useColorScheme()` returns `{ scheme, resolvedScheme, setScheme }` |
| Control it yourself        | `<ThemeProvider scheme="dark" onSchemeChange={...}>`               |
| Remember the choice        | `<ThemeProvider storageKey="...">`                                 |
| Change colors for one area | `<ThemeProvider theme={{ colors: { primary: '#4f46e5' } }}>`       |
| Light and dark values      | `colors: { accent: { light: '#4f46e5', dark: '#818cf8' } }`        |
| Override any token         | Set `--tact-*` on any ancestor in your own CSS                     |

The provider is a `display: contents` element. It does not set a page background, so set one with a token on your root element.

## Size

`pnpm size` measures what a consumer ships (gzip, React excluded) and fails when a budget in `packages/react/size-budgets.json` is exceeded. It also checks that `Button` pulls in no theme code.

| Entry    | JS gzip | CSS gzip |
| -------- | ------- | -------- |
| `button` | 3.3 kB  | 0.6 kB   |
| `theme`  | 0.8 kB  | < 0.1 kB |

Most of `Button`'s JS is Base UI's button (about 3.1 kB gzip). Our wrapper adds about 0.1 kB.

## Principles

- **No provider required.** Theming is CSS variables on any ancestor. `ThemeProvider` adds scheme state and overrides.
- **Tokens only.** Components read `--tact-*` variables and never hardcode colors or scales.
- **Tree-shakeable.** One entry per component, `sideEffects` lists only CSS, and each module builds to its own file.
- **Motion budget.** Animate `transform`, `opacity` and colors only, never layout properties. Respect `prefers-reduced-motion`.
- **React is a peer.** It is never bundled.
