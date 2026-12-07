# TWO Design Kit docs

The design specs (start here when building a page, component or bot surface):

1. [tokens.md](./tokens.md): colour roles and every contrast pair, type, space, radius, elevation, grid and breakpoints, motion and reduced motion, icons, and the mapping to today's code.
2. [components.md](./components.md): every component with anatomy, sizing, states, content rules and accessible name and role.
3. [templates.md](./templates.md): home (guest and member), events, event detail with Lifeline, ladder, members, profile, join and admin, at 1280 and 390.
4. [voice.md](./voice.md): voice, mechanics, word list, do and don't.
5. [accessibility.md](./accessibility.md): WCAG 2.2 AA rules and the checks a PR runs.
6. [discord.md](./discord.md): embed colours and anatomy, field patterns, the bot-log line format, Echo and Lifeline messages, buttons.
7. [idea-bank.md](./idea-bank.md): ideas that are not in the build.

Visual reference: `mockups/png/` (8 surfaces × 1280 and 390, regenerated from `dist/css/tokens.css`; fixture names and numbers are invented). How to regenerate them: [Development](./operations/00_development.md#mockups).

Using the kit from two-web-next or two-bot-next: [Pinning and updating](./user/install.md). Questions: [FAQ](./user/faq.md). The outputs at a glance: [Using the kit](./user/README.md).

Source of the design: the Ember Hours custom design and its visual-direction concept, chosen by the owner on 2026-11-03.

---

## Working on TWO Design Kit

Start with the [development runbook](./operations/00_development.md),
[contribution policy](../CONTRIBUTING.md), and [trademark policy](../TRADEMARK.md).

Internal docs preserve architectural decisions, trust boundaries, conventions, and cross-cutting
traps that the source alone does not explain. Most code changes do not need an internal
documentation update. Follow the [documentation rules](../AGENTS.md#documentation) before adding
anything.

### Internals (in reading order)

- [00 · Glossary](./internals/00_glossary.md)
- [01 · Architecture](./internals/01_architecture.md)
- [15 · Testing](./internals/15_testing.md)
- [17 · Scripts](./internals/17_scripts.md)

### Runbooks

- [00 · Development, mockups and local builds](./operations/00_development.md)
- [03 · Release](./operations/03_release.md)
