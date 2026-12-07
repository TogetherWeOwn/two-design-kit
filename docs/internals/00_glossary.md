# Glossary

- **Token**: a named design value in W3C DTCG format (`$value`, `$type`) under `tokens/`.
- **Primitive**: a raw token (`color.ember`, `color.ground.0`). Components never use primitives.
- **Role**: a token components use (`color.bg.*`, `color.text.*`, `color.state.*`), an alias of a primitive.
- **Site alias**: a `role.*` token that keeps an existing stylesheet hook working (`role.page` builds to `--two-page`).
- **Ground**: one of the stacked background levels (0 canvas to 3 overlay).
- **Contrast pair**: a declared text/ground or non-text/ground combination in `tokens/contrast.json`, gated at 4.5:1 (text) or 3:1 (non-text).
- **Drift**: a difference between the committed `dist/` and a fresh build.
- **Ember Hours**: the current theme.
- **Echo**, **Lifeline**, **Now Line**: product concepts with their own components; see `docs/components.md`.
