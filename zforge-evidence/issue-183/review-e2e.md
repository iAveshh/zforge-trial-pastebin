# End to end check of issue-183

The new helper is not used by the worker or the site, so the running app cannot show any criterion. Each criterion is judged by the unit tests in zforge's test run.

Live smoke check: the front page answers `GET /` with 200 and renders (`review-e2e-1.png`): pass. It does not exercise the helper.

| Criterion | Tried on the app | Result |
| --- | --- | --- |
| 1 to 7 | Not possible | Shown by test, not counted below |
