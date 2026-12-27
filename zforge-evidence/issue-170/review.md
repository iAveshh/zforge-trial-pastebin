# Review: issue-170

**Result:** the change meets the spec. No defects found, so nothing was changed.

## What was reviewed

The two files this change adds: `shared/unescapeTableCell.ts` and `shared/test/unescapeTableCell.spec.ts`. The existing escape helper was read for comparison.

## Acceptance criteria

| Criterion | Test | Result |
| --- | --- | --- |
| 1. Empty string | "the empty string stays empty" | met |
| 2. Each escaped pipe | "each escaped pipe becomes a pipe" | met |
| 3. Only one backslash removed | "only the one backslash before a pipe is removed" | met |
| 4. Other backslashes stay | "a backslash that is not before a pipe stays" | met |
| 5. Backtick stays | "a backtick stays" | met |
| 6. `x\|y` survives both ways | "a simple name survives escaping and unescaping" | met |
| 7. Tests in `shared/test/` | the six tests above | met |

## Quality

- One global replace, read once from left to right. It matches the spec design.
- The file comment states the limit: the helper is not a full reverse of the escape.
- No unused code and no unrelated changes. Nothing else uses the helper, as the spec asks.

## Known limit (accepted in the spec, not a finding)

A name with a backslash directly before a pipe does not come back exactly. The spec lists this as an open question and answers it "no".

## Findings

None.
