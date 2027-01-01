# Add a helper that masks GitHub tokens

## Why

A paste can hold a GitHub token by mistake. No shared helper hid it.

## What changed

Developers get a helper that hides classic GitHub tokens in a text.

- Each token reads `ghp_***`, and the other text stays.
- The site does not use the helper yet, so visitors notice nothing.
- The test tokens are made when the tests run. The approved spec asked for whole strings, but a newer project rule forbids them.
- A fix for one rare case was committed during review, but the push was rejected.

## How verified

The unit tests and the project's check command passed, with the review fix included. The helper was not tried in the app, because nothing uses it.

- AC1: Test "returns an empty string for an empty string" - passed
- AC2: Test "masks a token of 36 letters or digits"; one rare case needs the unpushed fix - not verified
- AC3: Test "keeps the text before and after a token" - passed
- AC4: Test "masks every token, also two written back to back" - passed
- AC5: Test "leaves a text that is too short to be a token" - passed
- AC6: Test "masks a longer run as one token" - passed
- AC7: Read the test file in `shared/test/` - passed

## Risk and rollback

- The helper misses other token kinds, so it is not a full secret filter.
- Check that the branch has the test "masks a token that ends in ghp before an underscore". Without it, such a token stays readable.
- **Not checked:** the final code on the pull request, because the remote branch moved during this run. zforge's test run covers only the code it runs on.
- **To undo:** revert the change. No stored data needs to be restored.

## Out of scope

Using the helper in the worker or the site, and hiding other token kinds.
