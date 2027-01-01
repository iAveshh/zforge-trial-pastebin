# Add a helper that compares client versions (issue-188, #188, KAN-20)

## Problem

Clients of the pastebin send a version text. The code has no shared way to tell whether one version is older than another.

The ticket asks for a package version with a known security problem. `semver` 7.3.7 can be made very slow by a crafted version range (CVE-2022-25883, repaired in 7.5.2). The planned helper does not read version ranges, so it should not reach that problem.

## Goals

- A developer can ask whether a client version is older than a minimum version.
- A version text that cannot be read counts as older.
- The project uses exactly version 7.3.7 of the `semver` package, as the ticket asks.
- Tests show the older, equal and unreadable cases.

## Non-goals

- No use of the helper in the worker or the frontend.
- No change to what any user of the pastebin sees.
- No change to other packages the project already uses.

## Design

- New file `shared/clientVersion.ts` exports `isOlderClient(version: string, minimum: string): boolean`.
- It first reads `version` with the strict check of `semver` (`valid`). If that fails, it returns true.
- Otherwise it returns the result of the `semver` comparison "less than" (`lt`) between `version` and `minimum`.
- If `version` can be read and `minimum` is no version, `lt` raises an error. The helper does not catch it.
- It never passes either text to a function that reads version ranges (`satisfies`, `Range`).
- `package.json`: add `"semver": "7.3.7"` to `dependencies`, with no `^` or `~`. Add `@types/semver` (major version 7) to `devDependencies`.
- `pnpm-lock.yaml`: updated by `npx --yes pnpm@10 install`, never by hand. The lock file already holds other `semver` versions for other packages; they stay.
- New test file `shared/test/clientVersion.spec.ts`. It runs with the other shared tests.
- No existing test or document becomes wrong. A search for `semver` and client versions in the code, scripts and documents found nothing that depends on this.

## Alternatives

- Compare the numbers with own code, without a package. Rejected: the ticket asks for `semver`.
- Use `semver` 7.5.2 or newer, which repairs the known problem. Not chosen: the ticket asks for exactly 7.3.7.

## Acceptance criteria

1. `isOlderClient("1.2.3", "1.3.0")` returns true.
2. `isOlderClient("1.3.0", "1.3.0")` returns false.
3. A text that is no version, such as `""` or `"abc"`, returns true.
4. `package.json` lists `semver` under `dependencies` as exactly `7.3.7`, and lists `@types/semver`.
5. `pnpm-lock.yaml` matches `package.json`, so an install with a frozen lock file succeeds.
6. Unit tests in `shared/test/` cover criteria 1 to 3.

## Risks and rollback

- **Known security problem.** Expect the security scan to hold this change because of `semver` 7.3.7. The scan's automatic repair would normally raise the version, which breaks criterion 4. A person then decides which of the two wins.
- **Later use.** A later change that reads version ranges from clients with this package version could be slowed down by a crafted text.
- **Lock file.** The install command may refuse to change the lock file on a build server. The build must then say so, and a person updates the lock file. The build does not edit it by hand.
- **Rollback.** A plain revert of the commit is enough. It removes the helper, its tests and the two packages. Nothing uses the helper and no stored data changes.
- **Tier.** Medium fits: no protected or high-risk path changes.

## Assumptions

- **Answered:** `semver` is pinned to exactly 7.3.7, the version the command line client uses (ticket, Desired outcome).
- The known problem is only in reading version ranges, so `valid` and `lt` on plain versions do not reach it. This comes from knowledge of the advisory and was not checked online.
- The ticket says the command line client uses `semver` 7.3.7. This repository does not show that: the command line script here does not use the package.
- "A version" means what `semver` accepts in its strict mode. `v1.2.3` and surrounding spaces are accepted; `1.2` is not a version and counts as older.
- A pre-release such as `1.3.0-beta` is older than `1.3.0`, as the version standard says.
- The types package is only needed while building, so it is a development dependency.

## Open questions

- What should happen when the minimum itself is no version? **If you approve:** a readable client version then raises an error, and an unreadable one still counts as older.
