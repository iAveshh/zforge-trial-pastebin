# Review of issue-189

The helper works as the spec says. One point needs a person: the change now also adds the `semver` package, which the spec does not ask for.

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

1. Open: `package.json` also adds `semver` as a runtime dependency. The spec and the ticket do not ask for it, and no code imports it. A commit on this branch added version 7.3.7. zforge's package scan held it as vulnerable (GHSA-c2qf-rxjj-qqgw). It was then raised to 7.5.2, with a test in `worker/test/dependencies.spec.ts`. It was not removed here, because that commit was made on purpose outside this build. A person decides: keep it, or remove the entry and its test.
2. Resolved: the lock file was not updated after the build, so the tests could not load `ms`. A later commit updated it.
3. Resolved: an earlier lock file update had dropped the platform lines of other packages. The present diff only adds lines.

No other findings. `shared/parsers.ts` is unchanged and nothing calls the helper. A very large but usable number gives a very long day count, which the spec allows.
