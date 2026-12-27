# Make text safe in a Markdown table cell: plan (issue-167)

**Goal:** A paste name with a `|` or a line break can no longer break a Markdown table row. Nothing in the running app changes yet.

**Spec:** `zforge-evidence/issue-167/spec.md`

**Approach:** One new pure function with no dependencies, plus its unit test. Nothing imports it yet. The existing test setup already picks up `shared/test/`.

**Tier:** medium

### Task 1: A name with a `|` or a line break stays in one table cell

**Files:**
- Create: `shared/escapeTableCell.ts`
- Test: `shared/test/escapeTableCell.spec.ts`

**Interface:** `escapeTableCell(text: string): string`

**Covers:** acceptance criteria 1 to 8.

- [ ] **Step 1: Write the failing test**

Create `shared/test/escapeTableCell.spec.ts`. In `String.raw` strings each backslash is one real backslash.

```ts
import { expect, test } from "vitest"
import { escapeTableCell } from "../escapeTableCell.js"

test("the empty string stays empty", () => {
  expect(escapeTableCell("")).toStrictEqual("")
})

test("each pipe is escaped", () => {
  expect(escapeTableCell("a|b")).toStrictEqual(String.raw`a\|b`)
  expect(escapeTableCell("||")).toStrictEqual(String.raw`\|\|`)
})

test("LF and CRLF each become one space", () => {
  expect(escapeTableCell("a\nb")).toStrictEqual("a b")
  expect(escapeTableCell("a\r\nb")).toStrictEqual("a b")
  expect(escapeTableCell("a\n\nb")).toStrictEqual("a  b")
})

test("a lone CR becomes one space", () => {
  expect(escapeTableCell("a\rb")).toStrictEqual("a b")
})

test("backticks are kept as typed", () => {
  expect(escapeTableCell("`a`")).toStrictEqual("`a`")
})

test("backslashes before a pipe cannot cancel the escape", () => {
  expect(escapeTableCell(String.raw`a\|b`)).toStrictEqual(String.raw`a\\\|b`)
  expect(escapeTableCell(String.raw`a\\|b`)).toStrictEqual(String.raw`a\\\\\|b`)
})

test("backslashes not followed by a pipe are kept", () => {
  expect(escapeTableCell(String.raw`a\b\\c`)).toStrictEqual(String.raw`a\b\\c`)
  expect(escapeTableCell("a\\")).toStrictEqual("a\\")
})
```

- [ ] **Step 2: Run the test and see it fail**

Run: `npm run test:factory`
Expected: FAIL. `shared/test/escapeTableCell.spec.ts` cannot resolve `../escapeTableCell.js`. All other tests pass.

- [ ] **Step 3: Implement**

Create `shared/escapeTableCell.ts`:

```ts
// Makes text safe inside one Markdown table cell. It protects the table's shape
// only: it is not an HTML sanitiser. Each line break (CRLF, CR or LF) becomes one
// space. Each pipe is escaped, and backslashes directly before it are doubled so
// they cannot cancel the escape.
export function escapeTableCell(text: string): string {
  return text
    .replace(/\r\n|\r|\n/g, " ")
    .replace(/(\\*)\|/g, (_match, backslashes: string) => `${backslashes}${backslashes}\\|`)
}
```

- [ ] **Step 4: Run the tests and the build check**

Run: `npm run test:factory`
Expected: PASS, including the 7 new tests.

Run: `npm run check:factory`
Expected: passes (lint and type check, no errors).

- [ ] **Step 5: Commit**

```bash
git add shared/escapeTableCell.ts shared/test/escapeTableCell.spec.ts
git commit -m "feat: add an escapeTableCell helper (KAN-20, issue-167)"
```
