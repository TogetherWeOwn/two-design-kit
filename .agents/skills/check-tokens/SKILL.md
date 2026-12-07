---
name: check-tokens
description: Use when verifying a token, contrast or build change end to end.
---

1. `vp run check` (validate, drift, build, contrast, typecheck, tests).
2. `rustc --edition=2021 --crate-type=lib dist/rust/brand_tokens.rs -o /tmp/brand_tokens.rlib`.
3. Open `dist/css/tokens.css` and confirm the changed variables and the reduced-motion layer.
4. If the change alters how a page looks, regenerate the affected mockups (docs/operations/00_development.md#mockups) and look at them.
5. Report the commands you ran and what you saw.
