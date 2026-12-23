# Testing

## What to test

"Assert what the code's users can observe, so that the test fails when that behavior breaks and keeps passing when only the internals change." ([pstack](https://github.com/backnotprop/pstack/blob/main/skills/principle-test-behavior-not-implementation/SKILL.md))

Tests run on `node:test`: `test/tokens.test.mjs` reads the committed `dist/` files and checks that the theme reaches every platform. The gates (validate, drift, contrast, typecheck, `rustc`) cover the rest.

A contrast pair is tested by declaring it in `tokens/contrast.json`, not by a unit test.
