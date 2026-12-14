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

## Principles

- **No provider required.** Theming is CSS variables on any ancestor.
- **Tokens only.** Components read `--tact-*` variables and never hardcode colors or scales.
- **Tree-shakeable.** `sideEffects` only lists CSS, and each module builds to its own file.
- **Motion budget.** Animate `transform` and `opacity` only, and respect `prefers-reduced-motion`.
- **React is a peer.** It is never bundled.
