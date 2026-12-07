# FAQ

## The kit doesn't cover what I need. Can I add it in the product repo?

No. A TWO product repo never defines its own token or variant. Open a kit PR (token, component or state) and use it once it is tagged.

## Why does CI fail with drift?

`dist/` is committed so consumers can vendor it without running the build. After editing `tokens/`, run `vp run build` and commit the result.

## Can I lower a contrast minimum or remove a reduced-motion guard to make a change pass?

No. Weakening a rule needs its own PR, its own justification and the UX Designer's review.
