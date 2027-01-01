# Review of issue-183

## Result

The helper meets the ticket. One rare gap found in review is fixed and on the pull request. No finding is open.

## Findings

1. **Fixed: a rare token was not hidden.** A token that ends in `ghp` and is directly followed by `_` stayed readable. This broke acceptance criterion 2.
   - An earlier run found it, but its fix never reached the branch.
   - This run added the test first and saw it fail. The pattern in `shared/maskTokens.ts` then got a second alternative.
   - Commit "fix: mask a token that ends in ghp before an underscore" is pushed. It also tests a short text after a token, and a token right after a too short one.
2. **Note, no change: one reading is ambiguous.** Take `ghp_`, 33 characters, `ghp_`, then 36 more. It can be read two ways. The helper hides the second, full token and keeps the first part.
3. **Note, no change: a very long run ending in `ghp` before `_`.** From 39 characters on, the last `ghp` stays and the rest is hidden. The spec's design says a match stops before a following `ghp_`.
4. **Departure from the spec, kept: test tokens are built when the tests run.** The spec asks for whole strings in the test file. The project's newer build rule forbids that, also for approved specs. The tokens are invented, full length and random, so criterion 7 is met. The approver should know this.
5. **Note, no change: random test input.** Token bodies differ on each run. The expected results do not depend on the characters drawn.
6. **Note for the approver: a sample key is in the branch history.** A trial commit added a made-up private key file, and a later commit removed it. The change itself does not contain it. A person allowed the key scan finding.

## Acceptance criteria

Criteria 1 to 7 are met and tested.

## Other checks

- Only two new files under `shared/` change code. No existing file or test changes.
- Nothing else uses the helper, as the spec says. No dead code.
- `npm run test:factory` and `npm run check:factory` passed with the fix.
