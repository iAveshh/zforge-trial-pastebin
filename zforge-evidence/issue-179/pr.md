# feat: add a helper that stops names in a text from notifying people

## Why

Text holding `@name` can notify a person when copied into another tool. The project had no shared helper to prevent this.

## What changed

The project gets a ready helper for this, but users notice nothing yet.

- It puts an invisible character after an `@` that stands before a letter or digit.
- An `@` on its own, or before anything else, stays as it was.
- Hidden comments (`<!-- -->`) stay as they were, including names inside them.
- New tests cover these cases.

## How verified

The project's tests, lint and type check passed. The helper was not tried in the website, because nothing uses it yet. No check was made that another tool stops notifying a person.

- AC1: Test "the empty string stays empty" - passed
- AC2: Test "an @ right before a letter or a digit gets a zero width space" - passed
- AC3: Test "an @ before anything else stays" - passed
- AC4: Test "an HTML comment stays, also over several lines" - passed
- AC5: Test "names before and after a comment are still handled" - passed
- AC6: Tests in `shared/test/hideMentions.spec.ts` - passed

## Risk and rollback

- Low risk now, since nothing uses the helper.
- Names inside hidden comments can still notify a person.
- An email address passed through it gets the invisible character, so a copy would not work.
- Formatting such as code blocks is not read.
- A text with very many unclosed comments would be slow. Limit its size before using it on outside text.
- **Not checked:** how other tools treat the changed text. Only the text itself is tested.
- **To undo:** revert the commit. No data needs restoring.

## Out of scope

Using the helper in the website or the server.

## Project template

### What changed

A new helper makes `@name` in a text harmless. Nothing uses it yet.

### How to test

Run `npm run test:factory`.

- [x] The tests cover the change
