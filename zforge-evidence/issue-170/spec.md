# Add a helper that undoes the Markdown table escape (issue-170, #170, KAN-20)

## Problem

A paste name can be made safe for a Markdown table cell, but nothing turns the cell back into the name. Code that reads such a table would have to undo the escape itself.

## Goals

- A developer can turn an escaped cell back into text with one shared helper.
- Each escaped pipe reads as a plain pipe again.
- All other text, including other backslashes and backticks, comes back unchanged.
- A simple name such as `x|y` survives escaping and then unescaping.

## Non-goals

- No use of the helper in the worker or the frontend yet.
- No change to the existing escape helper.
- Line breaks that escaping turned into spaces are not restored.

## Design

Add `shared/unescapeTableCell.ts`, exporting `unescapeTableCell(text: string): string`.

It reads the text once, from left to right. Wherever a backslash sits directly before a pipe, it removes that one backslash. Nothing else changes. This is a single global replace of backslash-pipe with a pipe.

A short comment in the file states the limit: the helper is not a full reverse of the escape helper. The escape helper also doubles any backslashes that were already before a pipe, and turns line breaks into spaces.

Add `shared/test/unescapeTableCell.spec.ts`, in the style of the existing escape tests. No new dependency, interface change or data change.

## Alternatives

- Fully reverse the escape by halving each run of backslashes before a pipe. It would return any one-line name exactly. Not chosen, because the ticket says only one backslash goes.
- Put the helper in the existing escape file. Not chosen, because the ticket names its own file.

## Acceptance criteria

1. `unescapeTableCell("")` returns an empty string.
2. Each `\|` becomes `|`: the text `a\|b` gives `a|b`.
3. Only the one backslash before the pipe is removed: the text `a\\|b` gives `a\|b`.
4. A backslash that is not before a pipe stays: the text `a\b` gives `a\b`.
5. A backtick stays: the text ``a`\|b`` gives ``a`|b``.
6. For the text `x|y`, `unescapeTableCell(escapeTableCell(text))` returns the same text.
7. Unit tests in `shared/test/` cover each of criteria 1 to 6.

## Risks and rollback

The risk is small, because nothing uses the helper yet. A later user might expect every name to come back exactly. A name with a backslash directly before a pipe does not. For example, `a\|b` escapes to `a\\\|b` and unescapes to `a\\|b`. To roll back, revert the pull request.

## Assumptions

- The input is one table cell, without the surrounding table pipes.
- The stated rules win over the general wish to get the paste name back.

## Open questions

- Should a name that already has a backslash before a pipe come back exactly? This spec says no: it removes only one backslash, so `a\|b` comes back as `a\\|b`.
