# Development

## First checkout

1. Install the Vite+ CLI (`vp`, https://vite.plus) and Node 24.
2. `vp i` installs dependencies with pnpm.
3. `vp run dev` rebuilds `dist/` whenever a token file changes.

## The commands CI runs

- `vp check`: format and lint.
- `vp run typecheck`: the generated TypeScript.
- `vp run validate`: DTCG schema shape, types and reference resolution.
- `vp run drift`: fail if the committed `dist/` differs from a fresh build.
- `vp run contrast`: WCAG 2.2 AA over the declared pairs in `tokens/contrast.json`.
- `vp run test`: output acceptance tests.
- `rustc --edition=2021 --crate-type=lib dist/rust/brand_tokens.rs`: the generated Rust compiles.
- `vp run knip:check`: unused files, exports and dependencies.

`vp run check` runs validate, drift, build, contrast, typecheck and tests in that order. `vp run check:changed` runs the subset a change needs. After editing `tokens/`, run `vp run build` and commit `dist/`; CI fails on drift.

## Changing the kit

- **Tokens:** edit `tokens/*.tokens.json`; add any new colour pair to `tokens/contrast.json`; rebuild `dist/` in the same PR and name the visual effect in the PR body. Token content belongs to the UX Designer.
- **Components:** add the component or state to `docs/components.md` with anatomy, sizing, the state table, content rules and the accessible name and role, before any product PR uses it.
- **Mockups:** regenerate the affected PNGs when a token or component changes how a page looks.
- **Never weaken a rule to make a change pass:** a lower contrast minimum, a smaller target, a removed reduced-motion guard or a looser privacy rule needs its own PR, its own justification and the UX Designer's review.

## Mockups

Sources are in `mockups/src/`; renders in `mockups/png/`. To regenerate: `npm i --no-save playwright axe-core` in a scratch directory (set `REPO` to it), set `CHROMIUM` to a full Chromium binary (Playwright's default headless shell lays text out differently, so every page drifts), put the latin woff2 subsets of Mona Sans, Instrument Serif and Fragment Mono in `mockups/src/fonts/` (file names in `fonts.css`; OFL, not committed), then `cd mockups/src && for f in build-*.cjs; do node $f; done`, `node shot.cjs <page>.html ../png/<page>` and `node axe.cjs *.html` (exits 1 on any WCAG 2.0–2.2 A/AA or best-practice violation).
