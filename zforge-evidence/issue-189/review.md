# Review of issue-189

The helper works as the spec says. The extra `semver` package is gone, as a person decided. No finding is open.

## What was checked

- The diff against the base commit, outside the evidence folder.
- `npx --yes pnpm@10 install`: passed, and said the lock file is up to date.
- `npm run test:factory`: passed.
- `npm run check:factory`: passed.

## Acceptance criteria

1 to 4. Met. Tests in `shared/test/durationText.spec.ts` cover each one.
5. Met. `ms ^2.1.3` is a dependency and `@types/ms ^2.1.0` is a development dependency.
6. Met. The lock file fits `package.json`.
7. Met. The tests include the very large number.

## Findings

1. Resolved: `semver` was added as a runtime dependency outside the spec. The decision on the pull request was to remove it. It is no longer in `package.json`, and its test is gone from the diff.
2. Resolved: the lock file was not updated after the first build. A later commit updated it.
3. Resolved: an earlier lock file update had dropped the platform lines of other packages. The present diff only adds lines.

No other findings. `shared/parsers.ts` is unchanged and nothing calls the helper. A very large but usable number gives a very long day count, which the spec allows.
