# Architecture

Tokens are authored in [W3C Design Tokens (DTCG)](https://www.designtokens.org/) format under `tokens/` (see `tokens/README.md` for each file). A [Style Dictionary 5](https://styledictionary.com/) build (`sd.config.mjs`, `scripts/build.mjs`) emits them for every consumer into `dist/`:

- `dist/css/tokens.css`: custom properties, `color-scheme: dark`, and a `prefers-reduced-motion: reduce` layer that zeroes every duration.
- `dist/ts/tokens.ts`: typed, tree-shakeable constants plus a `tokens` map.
- `dist/rust/brand_tokens.rs`: brand colours as `u32` for Discord embeds.

`dist/` is committed. Consumers vendor these files at a pinned tag and never run this build.

## Gates

- `scripts/validate-dtcg.mjs`: DTCG shape, types and reference resolution.
- `scripts/check-drift.mjs`: rebuilds into a temp dir and diffs the committed `dist/`.
- `scripts/contrast-check.mjs`: WCAG 2.2 AA over the pairs in `tokens/contrast.json` (text 4.5:1, non-text 3:1). Exclusions there are deliberate design rules with a reason, never gaps.
- `tsconfig.check.json`: typechecks the generated TypeScript.
- `rustc` compiles the generated Rust (CI).
- `test/tokens.test.mjs`: acceptance tests over the committed outputs.

## Design rules the build enforces

- **One accent, rationed.** Ember (`#ff9c36`) is the only accent.
- **Echo rule.** Violet Echo text never sits on ground 3; Echo tags live on grounds 0-2. The contrast gate skips that pair deliberately (see `tokens/contrast.json` exclusions) and every other text pair must reach 4.5:1.
- **Reduced motion.** Motion tokens are never consumed outside a `no-preference` guard.
- **Dark only for v1.** `color-scheme: dark` is set; light roles can be added later without touching components.
- **Fonts stay OFL.** Mona Sans, Instrument Serif and Fragment Mono are SIL Open Font License families. No font binaries are vendored in this repo.
