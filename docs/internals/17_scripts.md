# Scripts

- `scripts/build.mjs`: the Style Dictionary build and the custom CSS, TypeScript and Rust formats. `OUT_DIR=<dir>` redirects output (the drift check uses it).
- `scripts/validate-dtcg.mjs`, `scripts/check-drift.mjs`, `scripts/contrast-check.mjs`: the token gates. Product code; change them with a test or a fixture run.
- `scripts/*.ts`: repository tooling (changed-file checks, knip, worktree setup). Standalone Node, no workspace imports.
- `mockups/src/*.cjs`: mockup builders, screenshotter and axe runner. They need Playwright installed separately (see [Development](../operations/00_development.md#mockups)).
