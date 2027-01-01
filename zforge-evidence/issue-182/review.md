# Review: issue-182

Result: the change still meets the spec after the default branch was merged in. No findings to fix, none open.

Reviewed the diff against the current base: `shared/countWords.ts` and `shared/test/countWords.spec.ts`, both new.

## Acceptance criteria

- Empty text returns 0: met, tested.
- Only white space returns 0: met, tested.
- `"one two\nthree"` returns 3: met, tested.
- Repeated white space counts as one separator: met, tested.
- White space at the start or end adds no word: met, tested.
- Tests in `shared/test/` cover each criterion: met, five tests.

## Quality

- Matches the design: counts matches of `/\S+/g`, returns 0 when there are none.
- No dead code, no unrelated changes. Nothing calls the helper, as the spec says.
- No clash with the merge: no other file outside the evidence mentions `countWords`.

## Runs after the merge

- `npm run test:factory`: passed, including the five new tests.
- `npm run check:factory`: passed.
