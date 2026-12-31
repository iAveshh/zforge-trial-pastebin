# Count the columns in a line of comma-separated text (issue-177, #177, KAN-20)

## Problem

A paste can hold a table as comma-separated text. No shared helper says how many columns a line of it has.

## Goals

- A developer can ask how many columns a line has and get a number.
- A comma inside double quotes stays part of its column.
- Empty columns are counted, including one at the end.
- Tests show each of these behaviours.

## Non-goals

- The worker and the frontend do not use the helper yet, so users notice no change.
- It does not split a line into its values.
- It does not check that the quoting is well formed.
- It does not handle other separators, such as tabs or semicolons.

## Design

Two new files, and no existing file changes.

- `shared/countColumns.ts` (new) exports `countColumns(line: string): number`.
- `shared/test/countColumns.spec.ts` (new) holds the unit tests, written like `shared/test/countLines.spec.ts`.

Approach:

1. Return 0 for the empty string.
2. Otherwise start at 1 and read the line one character at a time.
3. Each double quote switches between "inside quotes" and "outside quotes".
4. Each comma outside quotes adds 1.

A doubled quote inside a quoted column (`""`) switches twice, so it needs no special case.

The existing test setup already runs every `shared/test/**/*.spec.ts` file. No document or existing test becomes wrong.

## Alternatives

- Split the line on every comma: rejected, because a quoted comma would start a new column.
- Add a CSV library: rejected, because one count does not justify a new dependency.

## Acceptance criteria

1. `countColumns("")` returns 0.
2. `countColumns("a")` returns 1.
3. `countColumns("a,b,c")` returns 3.
4. A comma between double quotes does not start a new column: `countColumns('"x,y",z')` returns 2.
5. An empty column counts: `countColumns("a,,b")` returns 3.
6. A trailing comma adds an empty column: `countColumns("a,")` returns 2.
7. Unit tests in `shared/test/` cover each of the criteria above.

## Risks and rollback

The risk is low, because nothing uses the helper yet. No stored data, dependency or setting changes.

A plain revert of the commit is a full rollback. It deletes the two new files.

## Assumptions

- The caller passes one line. The helper gives line breaks no special meaning.
- Every double quote opens or closes a quoted part, even in the middle of a column. So `a"b,c` counts as 1 column.
- A quote that is never closed keeps all later commas in the same column.
- Spaces do not change the count.

## Open questions

None.
