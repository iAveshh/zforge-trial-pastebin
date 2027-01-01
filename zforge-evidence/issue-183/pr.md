# Add a helper that masks GitHub tokens

## Why

A paste can hold a GitHub token by mistake. No shared helper hid it.

## What changed

Developers get a helper that hides classic GitHub tokens in a text.

- Each token reads `ghp_***`, and the other text stays.
- The site does not use the helper yet, so visitors notice nothing.
- A rare case where a token stayed readable was found in review and fixed.
- The test tokens are made when the tests run. The approved spec asked for whole strings, but a newer project rule forbids them.

## How verified

The unit tests and the project's check command passed with the fix. The helper was not tried in the app, because nothing uses it.

- AC1: Test "returns an empty string for an empty string" - passed
- AC2: Tests "masks a token of 36 letters or digits" and "masks a token that ends in ghp before an underscore" - passed
- AC3: Test "keeps the text before and after a token" - passed
- AC4: Test "masks every token, also two written back to back" - passed
- AC5: Test "leaves a text that is too short to be a token" - passed
- AC6: Test "masks a longer run as one token" - passed
- AC7: Read the test file in `shared/test/` - passed

## Risk and rollback

- The helper misses other token kinds, so it is not a full secret filter.
- A few contrived inputs that contain `ghp_` twice can be read two ways. Part of such a text may stay readable.
- A made-up sample key from a trial of the key scan is still in the branch history. It is not in the final files.
- **Not checked:** the helper inside the worker or the site, because neither uses it. The unit tests cover the helper alone.
- **To undo:** revert the change. No stored data needs to be restored.

## Out of scope

Using the helper in the worker or the site, and hiding other token kinds.
