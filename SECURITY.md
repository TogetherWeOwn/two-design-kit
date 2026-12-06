# Security

Report vulnerabilities privately through GitHub:
[report a vulnerability](https://github.com/TogetherWeOwn/two-design-kit/security/advisories/new). The
[security policy](.github/SECURITY.md) covers disclosure and safe harbor.

The rest of this file is for agents and maintainers auditing TWO Design Kit or triaging
reports. It defines who is trusted with what, which boundaries a real finding
crosses, and what is intended. The reasoning behind each boundary lives in
[architecture](docs/internals/01_architecture.md),
in their area.

## The model in one paragraph

The kit holds no secrets and runs no service. Its outputs are static files other repos vendor at a pinned tag. What it protects is the integrity of those files and of the build that writes them: a malicious change to `scripts/` or a dependency could ship altered CSS, TypeScript or Rust into two-web-next and two-bot-next. Dependencies install with pnpm's release-age gate and no build scripts.

## How to audit and triage

- Name the precondition first: a contributor with a pull request, a compromised dependency, or someone with repository write access.
- Read tests and comments beside the code before calling a behaviour a defect.
  They show author intent and are evidence, not a decision: a test can pin a
  behaviour nobody chose, and a comment can be stale. Only this file and the
  docs say what is intended. If only a test or comment supports a behaviour,
  report it and say so.
- Follow the claim to its effect. A guard in a caller, a schema, or a version
  check elsewhere often means the cited lines cannot do what the report says.
- Rate severity by what reaches consumers: altered generated files, a script injected into `dist/`, or workflow access.
- Score severity with CVSS v3.1 and report it with GitHub's advisory levels: critical (9.0–10.0),
  high (7.0–8.9), moderate (4.0–6.9) or low (0.1–3.9).
- Check the reported commit against `main`. Reports often trail fixes.
- Prove a finding with a failing test at the lowest layer that shows it, as
  [Verifying](AGENTS.md#verifying) describes. Do not run a PoC against
  `dist/` or any live environment; use a dev server on seeded data.
- Treat report attachments as untrusted. Extract them into an empty directory
  outside the worktree and read PoCs before running anything.
- Fix confirmed findings rather than filing them. Keep advisory details out of
  public PRs until the fix ships.
- When a boundary here changes, update this file and the internal doc that
  explains it in the same PR.
