# Testing

## What to test

Tests run on `node:test`: `test/tokens.test.mjs` reads the committed `dist/` files and checks that the theme reaches every platform. The gates (validate, drift, contrast, typecheck, `rustc`) cover the rest.

Keep a new test when it pins one of these:

- an output contract a consumer relies on: a variable name, an exported constant, a `u32` colour;
- the reduced-motion layer or `color-scheme`;
- a build format change in `scripts/build.mjs`.

Not worth a test: copying token values into assertions one by one (drift already pins them), or Style Dictionary behaviour.

A contrast pair is tested by declaring it in `tokens/contrast.json`, not by a unit test.
