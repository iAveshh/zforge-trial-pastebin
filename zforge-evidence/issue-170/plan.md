# Plan: a helper that undoes the Markdown table escape (issue-170, #170, KAN-20)

**Result:** a developer can turn an escaped table cell back into text with one shared helper. Nothing in the app uses it yet.

**One limit:** the helper is not a full reverse of the escape. A name with a backslash directly before a pipe does not come back exactly. Line breaks stay as spaces.

**Approach:** one new file holds a single global replace of backslash-pipe with a pipe. One new test file covers it. No new dependency. The existing escape helper does not change.

**Commands:** dependencies are installed with `npx --yes pnpm@10 install --frozen-lockfile`. Tests run with `npm run test:factory`. Checks run with `npm run check:factory`.

### Task 1: A developer can turn an escaped table cell back into text

**Files**

- Create: `shared/test/unescapeTableCell.spec.ts`
- Create: `shared/unescapeTableCell.ts`

**Acceptance criteria covered:** 1 to 7.

- [ ] **Step 1: Write the failing test** in `shared/test/unescapeTableCell.spec.ts`:

```ts
import { expect, test } from "vitest"
import { escapeTableCell } from "../escapeTableCell.js"
import { unescapeTableCell } from "../unescapeTableCell.js"

test("the empty string stays empty", () => {
  expect(unescapeTableCell("")).toStrictEqual("")
})

test("each escaped pipe becomes a pipe", () => {
  expect(unescapeTableCell(String.raw`a\|b`)).toStrictEqual("a|b")
  expect(unescapeTableCell(String.raw`\|\|`)).toStrictEqual("||")
})

test("only the one backslash before a pipe is removed", () => {
  expect(unescapeTableCell(String.raw`a\\|b`)).toStrictEqual(String.raw`a\|b`)
})

test("a backslash that is not before a pipe stays", () => {
  expect(unescapeTableCell(String.raw`a\b`)).toStrictEqual(String.raw`a\b`)
})

test("a backtick stays", () => {
  expect(unescapeTableCell("a`\\|b")).toStrictEqual("a`|b")
})

test("a simple name survives escaping and unescaping", () => {
  expect(unescapeTableCell(escapeTableCell("x|y"))).toStrictEqual("x|y")
})
```

- [ ] **Step 2: See it fail.** Run `npm run test:factory`. Expected: FAIL in `shared/test/unescapeTableCell.spec.ts`, because `../unescapeTableCell.js` cannot be found. All other tests pass.

- [ ] **Step 3: Write the helper** in `shared/unescapeTableCell.ts`:

```ts
// Turns each backslash-pipe in a Markdown table cell back into a pipe. It is not
// a full reverse of escapeTableCell: that also doubles backslashes already before
// a pipe, and turns line breaks into spaces. Neither is undone here.
export function unescapeTableCell(text: string): string {
  return text.replace(/\\\|/g, "|")
}
```

- [ ] **Step 4: See it pass.** Run `npm run test:factory`. Expected: all tests pass.

- [ ] **Step 5: Run the checks.** Run `npm run check:factory`. Expected: passes.

- [ ] **Step 6: Commit** the two files with the message `feat: add unescapeTableCell helper (issue-170, KAN-20)`.

## Acceptance criteria coverage

| Criterion | Task | Test |
| --- | --- | --- |
| 1. Empty string | 1 | "the empty string stays empty" |
| 2. Each escaped pipe | 1 | "each escaped pipe becomes a pipe" |
| 3. Only one backslash removed | 1 | "only the one backslash before a pipe is removed" |
| 4. Other backslashes stay | 1 | "a backslash that is not before a pipe stays" |
| 5. Backtick stays | 1 | "a backtick stays" |
| 6. `x\|y` survives both ways | 1 | "a simple name survives escaping and unescaping" |
| 7. Unit tests for 1 to 6 | 1 | all of the above |
