# End to end, issue-188

Nothing in the app calls the new helper, so no criterion can be reached through it. The app was only checked for being unchanged for users.

- Smoke check, `GET /`: pass (200).
- Smoke check, screenshot of `/`: pass (`review-e2e-1.png`, page renders normally).
- Criteria 1, 2, 3, 6: not reachable live; shown by zforge's test run.
- Criteria 4, 5: not reachable live; shown by reading the configuration and lock file.
