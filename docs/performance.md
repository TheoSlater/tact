# Performance

Our defaults are static CSS, per primitive Base UI imports, independently consumable styles, no mandatory provider, no avoidable wrappers/state/effects, React/DOM peers, and CSS for simple hover/press effects. Layers are ordered `tact.reset, tact.base, tact.components, tact.utilities`; consumers should place overrides in the later utilities layer. Import `@tact-ui/react/styles.css` and the component stylesheet (for Button, `@tact-ui/react/button.css`).

## Run

- `pnpm bench` runs bundle and Chromium rendering reports.
- `pnpm bench:bundle` builds production consumer fixtures and checks sizes/tree shaking.
- `pnpm bench:render` measures mount, unchanged rerender, disabled update, unmount and DOM counts in Chromium.
- `pnpm bench:check` applies deterministic bundle and tree shaking budgets.

JSON reports are written to ignored `benchmarks/results/`; `baseline.json` retains the initial reviewed baseline. Add a component to the fixtures in `benchmarks/bundle.mjs` and rendering constructors in `benchmarks/render.mjs`. The unused named import fixture will automatically exercise root exports as the library grows. Inter-component removal cannot be demonstrated while Button is the only public component.

## Button initial baseline

Measured on this machine with production Vite/esbuild builds and React 19 (gzip JavaScript): native React/button 69,391 B; Base UI increment over native 3,727 B; our wrapper increment over Base UI 411 B; component CSS 470 B. Root and Button subpath builds match. Raw/minified/gzip/Brotli JS and CSS, plus raw total assets, are retained in `bundle.json` after running. Shared token CSS is included with library style fixtures; native and Base fixtures use equivalent static CSS. These contribution values depend on build inputs and are not universal package sizes.

Budgets track Base UI, wrapper JS, component CSS and shared CSS separately, and are derived from measurements with 512 B gzip JS / 64 B CSS headroom. The unused import fixture permits up to 1 KiB raw for Vite's bootstrap while checking that no component module remains. Deterministic failures cover output budgets, unused imports and unrelated Base UI primitives. React is aliased once in consumer builds; React and DOM are external from library output. The default Button produces one button element. Tailwind remains a consumer dependency, not a library dependency; the web app is the Tailwind integration fixture.

## Limits

Chromium runs production React through 1, 100, 1,000 and 5,000 instances, with 3 warmups and 15 samples. The two-animation-frame measurement approximates visible-update latency; it does not isolate React render/commit from layout and paint. Timings are informational and hardware/load dependent. The initial harness does not infer leaks from noisy heap snapshots or claim detached-node/listener/timer profiling. Button introduces no wrapper-owned timers or animation loops; CSS variables make theme switching independent of React rerenders. Do not treat these results as superiority claims against other libraries. Set future component budgets from equivalent measured workloads and their complexity.
