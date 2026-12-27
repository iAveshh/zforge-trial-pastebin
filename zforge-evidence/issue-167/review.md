# Review of issue-167

Result: the change meets the spec. One problem was found and fixed. Nothing is open.

## What was reviewed

The helper and its test. They are the only two code files this change adds. Nothing imports the helper yet.

## Acceptance criteria

All eight are met. Each of criteria 1 to 7 has a test in `shared/test/escapeTableCell.spec.ts`.

## Findings

1. Fixed: a very long run of backslashes made the helper very slow. A new test with 200,000 backslashes exceeded its 2 second limit (it ran about 16 seconds). The pattern now starts matching only at the head of a run. The output is unchanged and the test passes. The fix is committed.

## Other checks

- Backticks and other characters are left as typed.
- No dead code and no unrelated changes.
- The narrow limit inside code spans is already stated in the spec.

After the fix, `npm run test:factory` and `npm run check:factory` passed.
