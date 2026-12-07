# Pinning and updating

Consumers vendor the built files; they never run this build. Each consumer pins a release tag and copies the files it needs. Both product repos already vendor generated files with drift gates, a tag pin is one line to audit, and no package registry or git-dependency fetch runs at deploy time.

## two-web-next (CSS and TypeScript)

Pin a tag, then sync:

```sh
KIT_TAG=v1.0.3
KIT=vendor/design-kit
mkdir -p "$KIT"
curl -fsSL -o "$KIT/tokens.css" \
  "https://raw.githubusercontent.com/TogetherWeOwn/two-design-kit/$KIT_TAG/dist/css/tokens.css"
curl -fsSL -o "$KIT/tokens.ts" \
  "https://raw.githubusercontent.com/TogetherWeOwn/two-design-kit/$KIT_TAG/dist/ts/tokens.ts"
printf '%s\n' "$KIT_TAG" > "$KIT/VERSION"
```

The web repo keeps a drift test that re-downloads the two files at the pinned tag and diffs them against `vendor/design-kit/`. Updating is a one-line change to `VERSION` (plus the re-vendored files) in a normal PR.

Site variable mapping: role aliases drop the `role` segment, so `role.page` builds to `--two-page`. The mapping to the existing stylesheet hooks:

| Stylesheet hook   | Kit variable           |
| ----------------- | ---------------------- |
| `--color-page`    | `--two-page`           |
| `--color-surface` | `--two-surface`        |
| `--color-text`    | `--two-text`           |
| `--color-muted`   | `--two-muted`          |
| `--color-accent`  | `--two-accent`         |
| `--color-border`  | `--two-control-border` |

## two-bot-next (Rust)

```sh
KIT_TAG=v1.0.3
curl -fsSL -o crates/discord/src/brand_tokens.rs \
  "https://raw.githubusercontent.com/TogetherWeOwn/two-design-kit/$KIT_TAG/dist/rust/brand_tokens.rs"
```

The bot repo keeps a drift test that compares the vendored file against the tag, and declares the mapping once in `crates/discord/src/brand.rs`:

```rust
// Re-export the kit's colours under bot names.
pub use crate::brand_tokens::{BRAND_COLOR_EMBER as EMBED_ACCENT, BRAND_COLOR_LIVE as EMBED_LIVE};
```
