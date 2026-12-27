# End to end, issue-170

The app is running. Nothing in it uses the new helper, so no acceptance criterion can be tried against it.

Sent: `GET /`, which answered 200 with the home page. This only shows the app serves. It proves no criterion.

| Criterion | Tried on the app | Shown by |
| --- | --- | --- |
| 1 | no | test "the empty string stays empty" |
| 2 | no | test "each escaped pipe becomes a pipe" |
| 3 | no | test "only the one backslash before a pipe is removed" |
| 4 | no | test "a backslash that is not before a pipe stays" |
| 5 | no | test "a backtick stays" |
| 6 | no | test "a simple name survives escaping and unescaping" |
| 7 | no | `shared/test/unescapeTableCell.spec.ts` |
