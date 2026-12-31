# End to end, issue-179

Nothing in the website or server calls the new helper, so no criterion can be tried through the app. Each criterion is shown by zforge's test run (380 tests passed, lint and type check passed).

| Criterion | Result | Evidence |
|---|---|---|
| 1 | pass (test) | "the empty string stays empty" |
| 2 | pass (test) | "an @ right before a letter or a digit gets a zero width space" |
| 3 | pass (test) | "an @ before anything else stays" |
| 4 | pass (test) | "an HTML comment stays, also over several lines" |
| 5 | pass (test) | "names before and after a comment are still handled" |
| 6 | pass (test) | shared/test/hideMentions.spec.ts, 6 tests passed |

Live smoke check that the app is unaffected:

- The main page loads (review-e2e-1.png).
- A paste holding names and comments was uploaded (POST /, 200) and read back unchanged (GET, 200).
