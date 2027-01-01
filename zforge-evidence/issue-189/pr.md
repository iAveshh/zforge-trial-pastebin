# Add a helper that writes durations in words

## Why

A number of seconds is hard to read. No shared helper turns it into words.

## What changed

Developers get a shared helper that writes a number of seconds as words. Users notice nothing yet.

- 60 seconds reads "1 minute" and 7200 seconds reads "2 hours".
- A negative, endless or far too large value gives an empty text.
- The text is rounded to one unit, so 90 seconds reads "2 minutes".
- The `ms` package and its types are added to the project.

## How verified

The unit tests, the lint check and the type check passed. An install accepted the lock file as up to date.

- AC1: Test "60 seconds is one minute" - passed
- AC2: Test "7200 seconds is two hours" - passed
- AC3: Test "a negative number gives an empty text" - passed
- AC4: Test "a number that is not finite gives an empty text" - passed
- AC5: Read `package.json` in the diff - passed
- AC6: Install with pnpm 10 reported the lock file up to date - passed
- AC7: Tests in `durationText.spec.ts`, including the very large number - passed

## Risk and rollback

- Risk is low, because nothing uses the helper yet.
- The lock file also lost some platform hints for other packages. This is unrelated to the helper. A Linux install may download extra files.
- **Not checked:** the effect of the removed platform hints, and the helper in the worker or the website. Nothing calls it yet.
- **To undo:** revert the change and run the install again. No data needs restoring.

## Out of scope

No use of the helper in the worker or the frontend.
