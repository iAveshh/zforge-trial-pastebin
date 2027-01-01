# feat: add a helper that writes durations in words

## Why

A number of seconds is hard to read. No shared helper turns it into words.

## What changed

Developers get a shared helper that writes a number of seconds as words. Users notice nothing yet.

- 60 seconds reads "1 minute" and 7200 seconds reads "2 hours".
- A negative, endless or far too large value gives an empty text.
- The text is rounded to one unit, so 90 seconds reads "2 minutes".
- The `ms` package and its types are added to the project.

## How verified

The unit tests, the lint check and the type check passed. An install with pnpm 10 found the lock file up to date.

- AC1: Test "60 seconds is one minute" - passed
- AC2: Test "7200 seconds is two hours" - passed
- AC3: Test "a negative number gives an empty text" - passed
- AC4: Test "a number that is not finite gives an empty text" - passed
- AC5: Read `package.json` in the diff - passed
- AC6: Install with pnpm 10 accepted the lock file - passed
- AC7: Tests in `durationText.spec.ts`, including the very large number - passed

## Risk and rollback

- Risk is low, because nothing uses the helper yet.
- An extra `semver` package was added at first. It was removed again, as decided on this pull request.
- **Not checked:** the helper in the worker or the website, which do not use it yet. The unit tests cover it alone.
- **To undo:** revert the change and run the install again. No data needs restoring.

## Out of scope

No use of the helper in the worker or the frontend.

## Project template

### What changed

A shared helper writes a number of seconds as words.

### How to test

Run `npm run test:factory`.

- [x] The tests cover the change
