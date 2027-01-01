# Review of issue-183

## Result

The helper does what the ticket asks for ordinary tokens. One rare gap is open on the pull request: its fix could not be pushed.

## Findings

1. **Open: a rare token is not hidden.** A 36-character token that ends in `ghp` and is directly followed by `_` stays readable. This breaks acceptance criterion 2.
   - Found by reading the pattern in `shared/maskTokens.ts`, then shown by a new test that failed.
   - Fixed in a local commit, "fix: mask a token that ends in ghp before an underscore". The commit adds that test and one for a short text after a token. With it, `npm run test:factory` and `npm run check:factory` passed.
   - `git push origin HEAD` was rejected because the remote branch holds work this run does not have. Fetching it was not permitted. Nothing was forced.
   - Unless the commit reaches the branch, the gap remains.
2. **Departure from the spec, kept: test tokens are built when the tests run.** The spec asks for whole strings in the test file. The project's newer build rule forbids that, and says so also for approved specs. The tokens are still invented, full length and random, so criterion 7 is met. The approver should know this.
3. **Note, no change: random test input.** Token bodies differ on each run. The expected results do not depend on the characters drawn.

## Acceptance criteria

Criteria 1, 3, 4, 5, 6 and 7 are met and tested. Criterion 2 is met except for finding 1 on the pushed branch.

## Other checks

- Only two new files under `shared/` change code. No existing file or test changes.
- Nothing else uses the helper, as the spec says. No dead code.
