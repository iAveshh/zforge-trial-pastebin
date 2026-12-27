# feat: make text safe in a Markdown table cell

## Why

The paste list will be offered as a Markdown table. A paste name with a `|` or a line break would break its row.

## What changed

Text can now be made safe for one table cell, though nothing in the app uses this yet.

- A `|` is escaped, so it shows in the cell instead of splitting it.
- A line break becomes one space.
- Backslashes before a `|` are doubled, so they cannot cancel the escape.
- Very long runs of backslashes are handled quickly. Review found and fixed a slowdown there.

## How verified

The project's tests, lint and type check passed.

- AC1: Test "the empty string stays empty" - passed
- AC2: Test "each pipe is escaped" - passed
- AC3: Test "LF and CRLF each become one space" - passed
- AC4: Test "a lone CR becomes one space" - passed
- AC5: Test "backticks are kept as typed" - passed
- AC6: Test "backslashes before a pipe cannot cancel the escape" - passed
- AC7: Test "backslashes not followed by a pipe are kept" - passed
- AC8: Tests in escapeTableCell.spec.ts cover criteria 1 to 7 - passed

## Risk and rollback

- Low risk: nothing imports the new helper, so the app behaves as before.
- Inside a code span, backslashes directly before a `|` show doubled.
- The helper protects the table's shape only. It does not make text safe to show as a web page.
- **Not checked:** how a real Markdown viewer draws the table. The tests check the exact text produced.
- **To undo:** revert the pull request. No data needs restoring.

## Out of scope

Using the helper in the app, building the table, and escaping other Markdown or HTML characters.

## Project template

### What changed

A shared helper that keeps text inside one Markdown table cell.

### How to test

`npm run test:factory`

- [x] The tests cover the change
