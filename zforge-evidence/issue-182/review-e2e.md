# End to end: issue-182

The new helper is not used by the site, so no acceptance criterion can be tried on the running app.

- Smoke check: `GET /` answered 200 with the home page. This shows the app runs. It does not exercise any criterion.
- Criteria 1 to 5: not exercised live. Each is shown by its unit test in `shared/test/countWords.spec.ts` (zforge's test run passed).
- Criterion 6: not exercised live. The test file covers criteria 1 to 5.
