# End to end, issue-189

The app was running. Nothing in the app calls the new helper, so no acceptance criterion can be tried through it.

- Smoke check only: `GET /` answered 200, and the home page loads (`review-e2e-1.png`).
- Criteria 1 to 4 and 7: not exercised on the app. Shown by the tests in `shared/test/durationText.spec.ts`.
- Criteria 5 and 6: not exercised on the app. Shown by reading the package files.
