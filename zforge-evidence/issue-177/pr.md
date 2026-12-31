# feat: count the columns in a line of comma-separated text

## Why

A paste can hold a table as comma-separated text. No shared helper said how many columns a line has.

## What changed

Developers get a helper that says how many columns a line has; users notice no change.

- A comma inside double quotes stays part of its column.
- Empty columns are counted, including one at the end.
- An empty line has no columns.
- Unit tests cover these cases.

## How verified

The project's tests, build and lint and type checks passed. The code was reviewed against the spec and checked for security problems.

- AC1: Test "the empty string has no columns" - passed
- AC2: Test "each comma separates two columns" - passed
- AC3: Test "each comma separates two columns" - passed
- AC4: Test "a comma between double quotes does not start a new column" - passed
- AC5: Test "empty columns count, including one at the end" - passed
- AC6: Test "empty columns count, including one at the end" - passed
- AC7: Unit tests in countColumns.spec.ts cover AC1 to AC6 - passed

## Risk and rollback

- Low risk, because nothing uses the helper yet. No stored data, dependency or setting changes.
- **Not checked:** badly formed quoting has no tests. The spec only states how it is counted, and nothing uses the helper yet.
- **To undo:** revert the commit. No data needs to be restored.

## Out of scope

Using the helper in the worker or the frontend. Splitting a line into values. Checking the quoting. Other separators.
