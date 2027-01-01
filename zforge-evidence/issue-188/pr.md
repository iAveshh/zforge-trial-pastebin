# feat: add a helper that compares client versions

## Why

Clients of the pastebin send a version text. The code has no shared way to tell whether one is older than another.

## What changed

Planned, not built yet:

- A shared helper says whether a client version is older than a minimum version.
- A version text that cannot be read counts as older.
- The `semver` package is added at exactly 7.3.7, with its types.

## How verified

Not built yet. The plan is to add unit tests for the older, equal and unreadable cases. Then run the project tests, the lint and type checks, and an install.

## Risk and rollback

`semver` 7.3.7 has a known denial-of-service problem in reading version ranges (CVE-2022-25883). The planned helper does not read ranges. The security scan may still hold the change.

A plain revert of the commit removes the helper and the packages. No stored data changes.

## Out of scope

The worker and the frontend do not use the helper yet.
