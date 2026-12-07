# Release

The kit publishes nothing to a registry and deploys nothing. A release is an annotated semver tag; consumers pin the tag and vendor `dist/` at it (see [Pinning and updating](../user/install.md)).

## Version rule

- A changed token value, a new token or a new component spec is a **minor** bump.
- A renamed or removed token, or a changed output format, is a **major** bump with a migration note in `CHANGELOG.md`.
- A fix that leaves every output byte the same (docs, scripts, tests) is a **patch** bump.

## Cutting a release

Agents may cut a release themselves whenever they are working toward a specific release; it needs no separate approval.

1. On an up-to-date `main`, run `vp run check` and confirm it passes.
2. Bump `version` in `package.json` and add the `CHANGELOG.md` entry in a normal PR.
3. After it merges, tag the merge commit and push the tag:

   ```sh
   git tag -a vX.Y.Z -m "vX.Y.Z"
   git push origin vX.Y.Z
   ```

4. Open the consumer PRs (two-web-next, two-bot-next) that move their pinned tag.
