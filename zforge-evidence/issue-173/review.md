# Review: a helper that puts text on one line

**Result: the change does what the spec asks. No open findings.**

Reviewed by reading the diff of the two new files against the base branch.

## Acceptance criteria

| Criterion | Met | Test in `shared/test/oneLine.spec.ts` |
| --- | --- | --- |
| 1. Empty text stays empty | yes | "the empty string stays empty" |
| 2. Each run of blanks becomes one space | yes | "each run of spaces, tabs and line breaks becomes one space" |
| 3. Blanks at both ends are removed | yes | "spaces, tabs and line breaks at the start and the end are removed" |
| 4. Only blanks gives empty text | yes | "a text of only spaces, tabs and line breaks becomes empty" |
| 5. Other characters stay, also the no-break space | yes | "other characters stay, including the no-break space at the start and the end" |
| 6. Unit tests cover 1 to 5 | yes | the five tests above |

## Correctness and quality

- The first step leaves at most one space at each end, so removing one space per end is enough.
- Both patterns run in linear time on long text.
- The helper has no error path: it takes a string and returns a string.
- No dead code and no unrelated changes. Nothing calls the helper yet, which the spec states as intended.
- The code and tests match the approved plan.

## Findings

None.
