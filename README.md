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

```tsx
import '@tact-ui/react/styles.css';
import { Button, ThemeProvider } from '@tact-ui/react';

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

## Components

| Component | Notes                                                                                                               |
| --------- | ------------------------------------------------------------------------------------------------------------------- |
| `Button`  | `variant`: `primary`, `secondary`, `ghost`, `danger`. `size`: `sm`, `md`, `lg`. Forwards its ref. Built on Base UI. |

Each component loads its own stylesheet when imported, so unused components cost nothing.

## Principles

- **No provider required.** Theming is CSS variables on any ancestor. `ThemeProvider` adds scheme state and overrides.
- **Tokens only.** Components read `--tact-*` variables and never hardcode colors or scales.
- **Tree-shakeable.** `sideEffects` only lists CSS, and each module builds to its own file.
- **Motion budget.** Animate `transform` and `opacity` only, and respect `prefers-reduced-motion`.
- **React is a peer.** It is never bundled.
