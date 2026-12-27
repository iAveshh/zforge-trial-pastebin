# feat: add a helper that undoes the Markdown table escape

## Why

A paste name can be made safe for a Markdown table cell. Until now, nothing turned the cell back into text.

## What changed

Developers get one shared helper that turns an escaped table cell back into text.

- Each escaped pipe reads as a plain pipe again.
- Other backslashes and backticks come back unchanged.
- Unit tests cover the stated cases.
- Nothing in the app uses the helper yet, so users see no difference.

## How verified

The test and check commands passed, including the new unit tests. The code was reviewed and scanned for security issues, with no findings. There was no manual check in the app, because nothing uses the helper.

- AC1: Test "the empty string stays empty" - passed
- AC2: Test "each escaped pipe becomes a pipe" - passed
- AC3: Test "only the one backslash before a pipe is removed" - passed
- AC4: Test "a backslash that is not before a pipe stays" - passed
- AC5: Test "a backtick stays" - passed
- AC6: Test "a simple name survives escaping and unescaping" - passed
- AC7: The new tests in `shared/test/` cover AC1 to AC6 - passed

## Risk and rollback

- Small risk, because nothing uses the helper yet.
- A name with a backslash directly before a pipe does not come back exactly. Line breaks stay as spaces.
- **Not checked:** use of the helper inside the app, because there is none. The unit tests cover the helper on its own.
- **To undo:** revert the pull request. No data needs restoring.

## Out of scope

Using the helper in the worker or the frontend, and changing the escape helper.

## Project template

### What changed

A shared helper that turns an escaped Markdown table cell back into text.

### How to test

Run `npm run test:factory`.

- [x] The tests cover the change
