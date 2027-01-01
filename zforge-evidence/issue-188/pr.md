# feat: add a helper that compares client versions

## Why

Clients of the pastebin send a version text. The code had no shared way to tell whether one is older than another.

## What changed

Developers get a shared check for outdated client versions. Users of the pastebin see no change.

- A helper says whether a client version is older than a minimum version.
- A version text that cannot be read counts as older.
- An unreadable minimum raises an error when the client version can be read.
- The `semver` package is added at exactly 7.3.7, as the ticket asks, with its types.
- The lock file also lost some platform notes on other packages, which the ticket does not ask for.

## How verified

The project tests, the lint and type checks and an install passed.

- AC1: Test "is true for a version below the minimum" - passed
- AC2: Test "is false for the minimum itself" - passed
- AC3: Test "counts a text that is no version as older" - passed
- AC4: Read `package.json` - passed
- AC5: Install reported the lock file as up to date - passed
- AC6: Tests in `shared/test/clientVersion.spec.ts` - passed

## Risk and rollback

- `semver` 7.3.7 has a known problem: a crafted version range can make it very slow. The helper never reads a range. iAveshh allowed it in the security scan.
- A later change that reads version ranges must raise the version first.
- The lock file no longer says which C library some Linux packages need. Linux installs may download more than before. Package versions are unchanged. Please accept this or ask for the lock file to be redone.
- **Not checked:** an install with the frozen-lock option, and installs on other systems. The project's own pull request checks cover the frozen install on their system.
- **To undo:** revert the change. No stored data is affected.

## Out of scope

The worker and the frontend do not use the helper yet.
