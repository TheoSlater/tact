# Tact

Lightweight, tree-shakeable React UI components with CSS-variable theming.

## Layout

| Path              | Purpose                                                              |
| ----------------- | -------------------------------------------------------------------- |
| `packages/react`  | `@tact-ui/react`, the published library                              |
| `apps/playground` | Local app for developing and seeing components (uses library source) |

## Commands

| Command                             | What it does                                           |
| ----------------------------------- | ------------------------------------------------------ |
| `pnpm install`                      | Install the workspace                                  |
| `pnpm dev`                          | Run the playground                                     |
| `pnpm test`                         | Run library tests (Vitest + jsdom)                     |
| `pnpm lint` / `pnpm lint:fix`       | Biome lint and format                                  |
| `pnpm typecheck`                    | TypeScript across packages                             |
| `pnpm build`                        | Build the library to `packages/react/dist`             |
| `pnpm size`                         | Bundle-size budgets per entry (after build)            |
| `pnpm check:package`                | `publint` and `attw` on the packed package             |
| `pnpm --filter @tact-ui/react sync` | Regenerate the root barrel and `exports` from `src/*/` |
| `pnpm --filter @tact-ui/react docs` | Regenerate `docs/tokens.md` from the stylesheet        |
| `pnpm check`                        | Everything above, the same as CI                       |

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
| `@tact-ui/react/button`     | `Button`                                                          |
| `@tact-ui/react/input`      | `Input`                                                           |
| `@tact-ui/react/field`      | `Field` (`Root`, `Label`, `Description`, `Error`)                 |
| `@tact-ui/react/form`       | `Form`                                                            |
| `@tact-ui/react/checkbox`   | `Checkbox`                                                        |
| `@tact-ui/react/switch`     | `Switch`                                                          |
| `@tact-ui/react/tabs`       | `Tabs` (`Root`, `List`, `Tab`, `Panel`)                           |
| `@tact-ui/react/popover`    | `Popover`                                                         |
| `@tact-ui/react/tooltip`    | `Tooltip`                                                         |
| `@tact-ui/react/dialog`     | `Dialog`                                                          |
| `@tact-ui/react/select`     | `Select`                                                          |
| `@tact-ui/react/toast`      | `Toast`, `useToast`                                               |
| `@tact-ui/react/theme`      | `ThemeProvider`, `useColorScheme`, color and theme types          |
| `@tact-ui/react`            | Everything above. Tree-shakes to the same output as the subpaths. |

Component reference: [docs/components.md](docs/components.md). Token reference: [docs/tokens.md](docs/tokens.md).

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

| Entry      | JS gzip | CSS gzip |
| ---------- | ------- | -------- |
| `button`   | 3.3 kB  | 0.8 kB   |
| `checkbox` | 8.5 kB  | 0.6 kB   |
| `dialog`   | 24.2 kB | 0.6 kB   |
| `field`    | 9.8 kB  | 0.2 kB   |
| `form`     | 3.4 kB  | < 0.1 kB |
| `input`    | 9.8 kB  | 0.4 kB   |
| `popover`  | 41.5 kB | 0.6 kB   |
| `select`   | 45.9 kB | 0.8 kB   |
| `switch`   | 6.4 kB  | 0.5 kB   |
| `tabs`     | 13.7 kB | 0.5 kB   |
| `theme`    | 0.95 kB | < 0.1 kB |
| `toast`    | 26.7 kB | 0.8 kB   |
| `tooltip`  | 34.3 kB | 0.5 kB   |

These are what each entry costs alone. Base UI supplies most of the JavaScript, and it is shared when an app uses several components. The root barrel ships every component stylesheet, so import from subpaths.

## Principles

- **No provider required.** Theming is CSS variables on any ancestor. `ThemeProvider` adds scheme state and overrides.
- **Tokens only.** Components read `--tact-*` variables and never hardcode colors or scales.
- **Tree-shakeable.** One entry per component, `sideEffects` lists only CSS, and each module builds to its own file.
- **One source of truth.** Entries come from `src/<name>/index.ts`. Exports, barrel and docs are generated and checked in CI.
- **Motion budget.** Animate `transform`, `opacity` and colors only, never layout properties. Respect `prefers-reduced-motion`.
- **React is a peer.** It is never bundled.
