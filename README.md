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
