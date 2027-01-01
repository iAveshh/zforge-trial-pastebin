# End to end, issue-189

The helper is not used by the worker or the frontend, so no acceptance criterion can be reached through the running app.

Smoke check only (not counted):

- `GET /` answered 200.
- Screenshot of `/` shows the home page as expected (`review-e2e-1.png`).

Criteria:

1. to 4. Not reachable on the app. Shown by named tests in zforge's passing test run.
5. and 6. Not reachable on the app. Checked by reading `package.json` and `pnpm-lock.yaml`.
7. Not reachable on the app. Shown by the test file and zforge's passing test run.
