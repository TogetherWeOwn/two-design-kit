# TWO Design Kit

two-design-kit is the design source of truth for the TWO product (two-web-next and two-bot-next). Tokens are in `tokens/` (DTCG), the build writes `dist/` (committed), and the specs are in `docs/*.md`.

## What makes TWO Design Kit special?

- Consumers first: `dist/` names and formats are a contract two other repos vendor. A rename or removal is a major version.
- Accessibility is a rule, not a goal: every text pair reaches 4.5:1 and every non-text pair 3:1 (`tokens/contrast.json`).
- Design decisions go to the UX Designer. If the kit doesn't cover something, add it here; never invent it in a product repo.

## A note from Ricky

I like ambitious ideas, simple systems, and software that feels obvious. Do not preserve complexity just because it already exists. Do not introduce machinery because it looks architecturally impressive. Understand the real constraint, then fight for the smallest model that makes the correct behavior unsurprising.

Channel both "measure twice, cut once" and "yagni". Fight scope creep. Try to honor the dev's intent in both a minimal and realistic fashion.

The rest of this document is meant to help you navigate the codebase and make changes effectively. Think of these instructions less as "hard rules", more as "good defaults". The developer's preferences should be able to override anything here.

Of note: Most TWO Design Kit changes come from AI agents running in T3 Code on a shared machine that also runs other projects' dev servers and agents. Be careful with processes, ports and data that are not yours. Design changes land here first; two-web-next and two-bot-next take them from the committed `dist/`. When you find a problem, fix its cause instead of working around it, and write code the next agent can read and change safely.

## Terminology

- People who use TWO are members (guests when signed out). People who build TWO surfaces are consumers of the kit.
- Domain terms (token, primitive, role, site alias, ground, contrast pair, drift): [00_glossary.md](docs/internals/00_glossary.md).

## The ways to hurt yourself

1. **Killing by pattern.** Never `pkill -f`, `pgrep | kill`, or `kill` a PID you found by matching a name, path, or worktree string. Your own agent process has this worktree's path in its argv, and this machine runs several other dev servers at once. Kill only a PID you captured at spawn, or the owner of your port from `ss -H -ltnp` after confirming `/proc/<pid>/cwd` is your worktree.
1. Editing `dist/` by hand. It is generated; edit `tokens/` and run `vp run build`.
1. Building before the drift check. `vp run build` overwrites `dist/` and hides drift; CI runs drift first.
1. Pointing a component at a primitive instead of a role.
1. Renaming a token as a minor change. Consumers break; it is a major bump with a migration note.

## Hit every surface

The most common defect in this repo is a change that works on the path you tested and is missing everywhere else. Before calling token or component work done, walk this list and say which entries applied:

- `tokens/*.tokens.json`, and `tokens/contrast.json` for any new colour pair.
- `dist/` rebuilt with `vp run build`.
- The spec in `docs/tokens.md` or `docs/components.md`.
- `CHANGELOG.md` with the bump and a migration note.
- The affected mockups when the change alters how a page looks.
- **Docs.** Check whether the change makes existing guidance inaccurate. Follow [Documentation](#documentation).

## Dev servers and test data

See [00_development.md](docs/operations/00_development.md) for setup, the token build and mockups. Agent-specific rules:

- Never edit `dist/` by hand.
- **Process lifecycle:** Start dev servers, and builds from your own shell so they exit with your session—never detach with `systemd-run`, `nohup`, `setsid`, or `tmux` unless asked. Stop background tasks with your harness's own stop.
- Run `vp run build` after changing `tokens/` and commit `dist/` in the same change.
- **Extra checkouts:** Put `git worktree add` next to this worktree, not in `/tmp`, and remove it when done.

## Verifying

- Before you push, run `vp run check:changed`. **Do not run repo-wide checks** (`vp run knip:check`) unless asked—CI owns the full suite.
- Iterate with `node --test <files>` (add `-t "<name>"` for large files) and `vp run typecheck`.
- Proof of a fix is not automatically a permanent test: commit a new test only when it clears the keep bar in [15_testing.md](docs/internals/15_testing.md) (zero new tests is valid, and almost never add a new standalone test file for a single bug fix). Follow [15_testing.md](docs/internals/15_testing.md).
- Give user-visible token or component changes one integrated pass in a real client: `check-tokens` (primary agent only; subagents do not launch dev servers). Inspect the rendered result and walk the flow as a user using the feature—checking layout, visual hierarchy, and ergonomics—and fix anything rough until you are satisfied before handing back. Report the commands you ran and what you saw.

## Pull requests

- Never make a PR unless the developer explicitly asks you to do so.
- Conventional commit titles, plain language: `feat(tokens): add a warn state for stale live data`.
- Body: the problem in a sentence or two, then how you fixed it. In Verification, list your proof (including ephemeral repro output or captures); `Tests kept: none` is normal when a fix does not clear the keep bar. End with the model and harness that did the work.
- UI changes need before/after images; motion or timing needs a short video. Upload PR evidence to GitHub—never commit PR-only screenshots or assets.
- One request is one PR. Split only when asked. Outside contributions follow [CONTRIBUTING.md](CONTRIBUTING.md#one-problem).
- When babysitting: watch the PR with your forge tooling and end your turn. Do not poll or sleep. Verify each bot finding against the source, fix real ones, dismiss false positives with a written reason. Stay quiet when nothing is new; stop when bots are green on the latest commit.

## Documentation

Most code changes do not need an internal documentation change. Agents can read the code.

- `docs/internals/` is for architectural decisions and their reasons, constraints that span components, and implementation traps that are hard to discover from the source. Before adding a paragraph, ask what a maintainer would get wrong without it. If reading the relevant code answers the question, leave it out.
- Do not document every feature, enumerate fields, methods, constants, timeouts, or migration numbers, narrate control flow, maintain file catalogs, or append PR summaries. Anything that can drift will drift; types, tests, and code already record the implementation. The glossary defines shared vocabulary; it is not a feature index.
- Use an internal doc when the reasoning crosses boundaries or needs context the code cannot carry well. Link to the relevant source instead of copying it.
- When a documented decision or constraint changes, rewrite or remove the affected text. Do not append another account of the new behavior. A new internal page needs a distinct, durable reason to exist.
- `docs/user/` helps users accomplish tasks in the shipped product's voice, without implementation details or contributor tooling. Focus on what a feature does, how to start, and anything unintuitive—not descriptions of buttons, layouts, or UI tweaks.
- `docs/operations/` holds maintainer setup, release, and debugging runbooks. Keep end-user server instructions in `docs/user/`.

## Plans and work artifacts

- Do not commit implementation plans, research notes, or agent scratch files (keep temporary material outside the worktree).
- Track active maintainer work in its GitHub issue or project item; external proposals belong in Ideas discussions. A merged PR is the implementation record.

## Where code lives

- `tokens/`: DTCG source (see `tokens/README.md`).
- `dist/`: generated outputs (committed).
- `scripts/`: the build and the gates (`.mjs`), plus repository tooling (`.ts`).
- `docs/*.md`: the design specs. `docs/wireframes/`: exploration SVGs.
- `mockups/`: renders (`png/`) and their sources (`src/`).
- `test/`: output acceptance tests.

### Internal docs by area

Read the matching doc before changing code in that area; code review enforces them.

| Area                 | Read first                                                                           |
| -------------------- | ------------------------------------------------------------------------------------ |
| Tokens and outputs   | [tokens.md](docs/tokens.md), [01_architecture.md](docs/internals/01_architecture.md) |
| Components and pages | [components.md](docs/components.md), [templates.md](docs/templates.md)               |
| Words                | [voice.md](docs/voice.md)                                                            |
| Accessibility        | [accessibility.md](docs/accessibility.md)                                            |
| Discord              | [discord.md](docs/discord.md)                                                        |

## Taste

- Keep the build a plain Style Dictionary config plus small formats. A consumer-specific need is a new format, not a post-processing step in the consumer.
- Inferred types over annotations. `any` is the enemy.
- Use the pstack Comment Sicko exceptions. Make internal constraints clear in the code. Keep legal notices, public API contracts, necessary external constraints, permitted directives and issue or RFC links for constraints the code cannot express. The `two/no-low-value-comments` lint rule limits comments to four content lines. It exempts license notices and recognized directives.
- Security matters, but do not over-index on dev-mode or maintainer-only features. Read [SECURITY.md](SECURITY.md) before auditing or triaging reports.
- If a rule here fights the task in front of you, say so loudly and get a human sign-off before breaking it.
