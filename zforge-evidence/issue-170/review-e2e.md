# End to end, issue-170

No acceptance criterion could be tried on the running app. The change adds a helper that nothing in the app calls.

One smoke request was sent: `GET /` answered 200 with the home page. It shows the app runs, not that any criterion holds.

| Criterion | Live result | Shown by |
| --- | --- | --- |
| 1 | not exercised | test "the empty string stays empty" |
| 2 | not exercised | test "each escaped pipe becomes a pipe" |
| 3 | not exercised | test "only the one backslash before a pipe is removed" |
| 4 | not exercised | test "a backslash that is not before a pipe stays" |
| 5 | not exercised | test "a backtick stays" |
| 6 | not exercised | test "a simple name survives escaping and unescaping" |
| 7 | not exercised | the six tests in `shared/test/unescapeTableCell.spec.ts` |

zforge's own test run passed: 369 tests, exit 0.
