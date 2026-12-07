# Using the TWO design kit

The kit ships three generated files and the specs in `docs/`:

| Output                                       | File                        | Consumer     |
| -------------------------------------------- | --------------------------- | ------------ |
| CSS custom properties + reduced-motion layer | `dist/css/tokens.css`       | two-web-next |
| Typed, tree-shakeable TypeScript             | `dist/ts/tokens.ts`         | two-web-next |
| Brand colours as `u32` for Discord embeds    | `dist/rust/brand_tokens.rs` | two-bot-next |

New components use the role tokens (`--two-color-bg-*`, `--two-color-text-*`, `--two-color-state-*`); the `role.*` aliases stay for existing stylesheet hooks. To vendor the files, see [Pinning and updating](./install.md).

This kit is the design of the TWO product only. Other products keep their design in their own repo under `docs/design/` and may copy token values with provenance, but never add components or tokens here.
