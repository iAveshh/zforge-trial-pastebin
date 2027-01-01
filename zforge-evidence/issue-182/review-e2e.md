# End to end: issue-182

The change adds a helper that nothing calls. No request to the app can reach it, so no criterion was tried live.

- `GET /`: 200, the home page loads. This only shows the app runs after the merge.
- Criteria 1 to 6: not exercised live. They are shown by `shared/test/countWords.spec.ts`, which passed 5 of 5 in zforge's test run (389 of 389 tests overall).
