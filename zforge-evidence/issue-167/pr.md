# feat: make text safe in a Markdown table cell

## Why

The paste list will be offered as a Markdown table. A paste name with a `|` or a line break would break its row.

## What changed

Planned: a shared helper that escapes `|` and turns line breaks into spaces, with unit tests. Nothing uses it yet.

## How verified

Not built yet. The plan is to write unit tests for each acceptance criterion first, then run the project's tests, lint and type check.

## Risk and rollback

Low: nothing imports the new helper. Reverting the pull request removes it.

## Out of scope

Using the helper in the app, building the table, and escaping other Markdown or HTML characters.
