# End to end: issue-173

No criterion could be tried on the running app: nothing in the worker or the frontend calls the new helper.

Smoke check only, not proof of any criterion:

- `GET /` answered 200 with the start page.
- A screenshot of `/` shows the start page as normal (`review-e2e-1.png`).

| Criterion | Live | Shown by |
|---|---|---|
| 1 | not exercised | unit test, passed |
| 2 | not exercised | unit test, passed |
| 3 | not exercised | unit test, passed |
| 4 | not exercised | unit test, passed |
| 5 | not exercised | unit test, passed |
| 6 | not exercised | the five unit tests in `shared/test/oneLine.spec.ts`, passed |
