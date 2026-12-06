---
title: Project Conventions
model: gpt-6-1-sol
reasoning: low
input: incremental
tools:
  - browse_code
  - modify_pr
include:
  - "tokens/**"
  - "scripts/**/*.mjs"
  - "docs/*.md"
exclude:
  - "dist/**"
requires:
  - Check
maxBudgetPerRun: 5
maxBudgetPerPR: 25
conclusion: neutral
showToolCalls: true
---

# Project conventions review

- Components use role tokens, never primitives. Flag a spec or token that points a component at a primitive.
- A token PR that changes values updates `dist/` in the same PR and names the visual effect in the body.
- A new colour pair is declared in `tokens/contrast.json`; an exclusion there carries a reason.
- A renamed or removed token is a breaking change: flag it unless the PR says major bump and has a migration note.
- A PR never lowers a contrast minimum, a target size, the reduced-motion guard or a privacy rule as a side effect.
- Keep the licensed base theme's files and name out of `tokens/`.
