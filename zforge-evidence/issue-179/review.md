# Review of issue-179

Result: the change meets all six acceptance criteria. No open finding.

## What was checked

- The change commit adds two files, `shared/hideMentions.ts` and `shared/test/hideMentions.spec.ts`. No existing source file changes.
- AC1: empty string test. Met.
- AC2: `@` before a letter and before a digit, including a non-English letter. Met.
- AC3: lone `@`, `@` at the end, and `@` before `_`, `.` or `@`. Met.
- AC4: comments on one line and over several lines, and the `--!>` ending. Met.
- AC5: names before and after a comment, and after `<!-->` and `<!--->`. Met.
- AC6: the tests are in `shared/test/`. Met.
- The code matches the plan. It has no dead code and no unrelated change.
- Nothing outside the two new files uses the helper.
- `npm run test:factory` passed and `npm run check:factory` passed in this run.

## Findings

None that need a fix.

Known limits, already written in the spec: names inside comments stay live, email addresses also get the invisible character, and Markdown is not read. Very many unclosed comment openings would be slow.
