# Components

Each component has its own entry point, so import from the subpath to keep bundles small:

```tsx
import '@tact-ui/react/styles.css';
import { Button } from '@tact-ui/react/button';
```

Every component is a thin styled layer over a [Base UI](https://base-ui.com) part. Behavior,
focus management and accessibility come from Base UI; styling comes from `--tact-*` tokens.
Props not listed here pass through to the underlying Base UI part.

| Entry      | Exports                           | Wraps    | Notes                                                                                              |
| ---------- | --------------------------------- | -------- | -------------------------------------------------------------------------------------------------- |
| `button`   | `Button`                          | Button   | `variant`: primary, secondary, ghost, danger. `size`: sm, md, lg.                                  |
| `input`    | `Input`                           | Input    | Inside `Field.Root`, label, description and error link automatically.                              |
| `field`    | `Field`                           | Field    | `Field.Root`, `Field.Label`, `Field.Description`, `Field.Error` (`match` picks the error).         |
| `form`     | `Form`                            | Form     | Coordinates validation. Errors appear on submit. Wrap any `Field.Root` group.                      |
| `checkbox` | `Checkbox`                        | Checkbox | Wrap in a `<label>` with text to make the row clickable.                                           |
| `switch`   | `Switch`                          | Switch   | On/off setting that applies immediately.                                                           |
| `tabs`     | `Tabs`                            | Tabs     | `Tabs.Root`, `List`, `Tab`, `Panel`. Arrow keys move between tabs.                                 |
| `popover`  | `Popover`                         | Popover  | `Root`, `Trigger`, `Content`, `Title`, `Description`, `Close`. Closes on outside click and Escape. |
| `tooltip`  | `Tooltip`                         | Tooltip  | `Root`, `Trigger`, `Content`. Opens on hover or focus.                                             |
| `dialog`   | `Dialog`                          | Dialog   | `Root`, `Trigger`, `Content`, `Title`, `Description`, `Close`. Modal, with backdrop.               |
| `select`   | `Select`                          | Select   | `Root` (pass `items` for labels), `Trigger`, `Value`, `Content`, `Item`.                           |
| `toast`    | `Toast`, `useToast`               | Toast    | Put `Toast.Provider` and `Toast.Viewport` once. `useToast()` returns `add` and `close`.            |
| `theme`    | `ThemeProvider`, `useColorScheme` | none     | Optional. Scheme, persistence and token overrides for a subtree.                                   |

## Usage notes

- **Overlays** (popover, tooltip, dialog, select, toast) render into the nearest `ThemeProvider`,
  so they follow its scheme and overrides.
- **Toast** hooks must run inside `Toast.Provider`. Base UI hides the close button from
  assistive technology until the toast is focused or hovered.
- **Bundle size:** Base UI supplies most of the JavaScript, and overlays cost the most because of
  positioning code. Budgets are in `packages/react/size-budgets.json`. Import only what you use.
