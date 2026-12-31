# Plan: count the columns in a line of comma-separated text (issue-177)

**Goal:** A developer can ask how many columns a line of comma-separated text has.

**Approach:** One new helper reads the line one character at a time and counts the commas outside double quotes. Nothing uses it yet. No existing file changes, and no existing test breaks.

**Spec:** `zforge-evidence/issue-177/spec.md`

**Constraints:**

- Only two new files. No new dependency.
- Vitest already runs `shared/test/**/*.spec.ts` (`vitest.config.js`), so no set-up changes.
- Tests import the helper with the `.js` suffix, like `shared/test/countLines.spec.ts`.

### Task 1: A developer can ask how many columns a line has

Covers acceptance criteria 1 to 7.

**Files:**

- Create: `shared/countColumns.ts`
- Test: `shared/test/countColumns.spec.ts`

**Interface:** `countColumns(line: string): number`

- [ ] **Step 1: Write the failing test** in `shared/test/countColumns.spec.ts`:

```ts
import { expect, test } from "vitest"
import { countColumns } from "../countColumns.js"

test("the empty string has no columns", () => {
  expect(countColumns("")).toStrictEqual(0)
})

test("each comma separates two columns", () => {
  expect(countColumns("a")).toStrictEqual(1)
  expect(countColumns("a,b,c")).toStrictEqual(3)
})

test("a comma between double quotes does not start a new column", () => {
  expect(countColumns('"x,y",z')).toStrictEqual(2)
})

test("empty columns count, including one at the end", () => {
  expect(countColumns("a,,b")).toStrictEqual(3)
  expect(countColumns("a,")).toStrictEqual(2)
})
```

- [ ] **Step 2: Run the test and see it fail**

Run: `npm run test:factory`
Expected: FAIL in `shared/test/countColumns.spec.ts`, because `../countColumns.js` does not exist. All other tests pass.

- [ ] **Step 3: Implement** `shared/countColumns.ts`:

```ts
// The number of columns in one line of comma-separated text. A comma between double quotes does not separate columns.
export function countColumns(line: string): number {
  if (line === "") return 0
  let columns = 1
  let quoted = false
  for (const character of line) {
    if (character === '"') quoted = !quoted
    else if (character === "," && !quoted) columns++
  }
  return columns
}
```

- [ ] **Step 4: Run the tests**

Run: `npm run test:factory`
Expected: PASS, including the four new tests.

- [ ] **Step 5: Run the build check**

Run: `npm run check:factory`
Expected: passes (lint and type check).

- [ ] **Step 6: Commit**

```bash
git add shared/countColumns.ts shared/test/countColumns.spec.ts
git commit -m "feat: count the columns of a comma-separated line (KAN-20, #177)"
```
