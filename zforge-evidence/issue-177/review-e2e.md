# End to end: issue-177

The app does not use the new helper yet, so no criterion can be tried on the running app. I sent `GET /`, which answered 200. That only shows the app still serves its home page.

| Criterion | Tried on the app | Shown by |
| --- | --- | --- |
| 1 to 7 | no | the unit tests in `shared/test/countColumns.spec.ts`, which passed in zforge's test run |
