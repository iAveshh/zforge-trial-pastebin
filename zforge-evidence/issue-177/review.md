# Review of issue-177

Result: the change meets the spec. No open findings.

Scope: `shared/countColumns.ts` and `shared/test/countColumns.spec.ts`, both new. They match the two files in the plan.

## Acceptance criteria

- AC1 to AC6: each has a matching assertion, and the code gives the expected value when traced by hand.
- AC7: the unit tests are in `shared/test/` and cover criteria 1 to 6.

## Correctness and quality

- The empty string returns 0 before counting starts.
- A doubled quote switches the quoted state twice, so it has no effect on the count.
- An unclosed quote keeps later commas in one column, as the spec assumes.
- No dead code, no unrelated changes, no existing file changed. Nothing else uses the helper.

## Notes, not findings

- The spec's assumptions (mid-column quote, unclosed quote, spaces) have no tests of their own. They are not acceptance criteria.
- The ticket speaks of a paste's "first line". The helper counts whatever one line the caller passes, as the approved spec says.
