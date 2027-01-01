# End to end, issue-189

The change adds a helper that no page or API calls. So no criterion can be tried on the running app.

Smoke check of the app (not a criterion):

- `GET /`: 200, the home page is served.
- Screenshot of `/`: the page renders (`review-e2e-1.png`).

Criteria:

1. to 4. Not exercised live. Shown by the unit tests in zforge's test run.
5. and 6. Not exercised live. Checked by reading the package and lock files.
7. Not exercised live. The tests exist and passed.
