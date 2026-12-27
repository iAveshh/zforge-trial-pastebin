# End to end: issue-167

The new helper is not used by the app yet, so no criterion can be seen on the running app. Criteria 1 to 8 are shown by the unit tests in zforge's own test run.

Smoke check that the app behaves as before:

- `GET /` answered 200: pass.
- Home page screenshot renders normally: pass (`review-e2e-1.png`).
