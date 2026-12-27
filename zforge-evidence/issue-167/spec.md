# Make text safe in a Markdown table cell (issue-167, #167, KAN-20)

## Problem

The paste list will be offered as a Markdown table. A paste name with a `|` or a line break would break its row. No shared helper makes such text safe.

## Goals

- A name with a `|` stays in one table cell and still shows the `|`.
- A name with a line break stays on one table row, with a space where the break was.
- Backticks in a name are kept as typed.
- Nothing in the running app changes yet.

## Non-goals

- No use of the helper in the worker or the frontend yet.
- No paste list or Markdown table is built.
- No escaping of other Markdown or HTML characters. The helper protects the table's shape only.

## Design

A new file `shared/escapeTableCell.ts` exports `escapeTableCell(text: string): string`. It is a pure function with no dependencies, so the worker and the frontend can both import it later.

- Each line break becomes one space. A `\r\n` pair is one break, not two. Two breaks in a row give two spaces.
- Each `|` becomes `\|`.
- Backslashes directly before a `|` are doubled. Otherwise they would cancel the escape and split the cell. For example, the text `a\|b` (one backslash) becomes `a\\\|b` (three).
- Everything else, including backticks and other backslashes, stays as it is.

Tests go in `shared/test/escapeTableCell.spec.ts`, which the existing test setup already picks up.

## Alternatives

- Replace only `|` and leave backslashes alone: rejected, because a name with `\|` would still break the row.
- Escape every backslash: rejected, because it changes text that does not threaten the table, and shows doubled backslashes inside code spans.
- Replace `|` with the HTML entity `&#124;`: rejected, because the ticket asks for `\|`, and the entity shows literally inside code spans.

## Acceptance criteria

1. `escapeTableCell("")` returns an empty string.
2. Each `|` becomes `\|`: the text `a|b` returns `a\|b`, and `||` returns `\|\|`.
3. A `\n` or `\r\n` becomes one space: `a\nb` and `a\r\nb` both return `a b`.
4. A lone `\r` also becomes one space.
5. A backtick stays as it is.
6. A backslash before a `|` cannot cancel the escape: the text `a\|b` returns `a\\\|b`.
7. A backslash not followed by `|` stays as it is.
8. Unit tests in `shared/test/` cover criteria 1 to 7.

## Risks and rollback

The change adds one new file and its test. Nothing imports the file yet, so the app behaves as before. Rollback is reverting the pull request.

One narrow limit: inside a code span, backslashes directly before a `|` show doubled. The row stays intact.

The helper is not an HTML sanitiser. Whoever uses it later must still treat paste names as untrusted when showing the table as a web page.

## Assumptions

- A lone `\r` counts as a line break, because Markdown treats it as one. The ticket names only `\n` and `\r\n`.
- Doubling backslashes before a `|` fits the ticket, which wants rows that do not break.
- The caller puts a space on each side of the cell text, as in `| name |`. So a backslash at the very end of a name needs no handling.

## Open questions

None.
