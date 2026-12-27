# Plan: a helper that puts text on one line (issue-173, #173, KAN-20)

One task. Nothing changes on screen, because no existing code uses the helper yet.

Spec: `zforge-evidence/issue-173/spec.md`. Tier: medium.

### Task 1: Text with line breaks can be put on one line

Covers acceptance criteria 1 to 6.

**Files**

- Create: `shared/test/oneLine.spec.ts`
- Create: `shared/oneLine.ts`

No other file changes. There is no new dependency.

**Step 1: write the failing test** in `shared/test/oneLine.spec.ts`. The no-break space is written as `\u00a0`, so it stays visible and formatting cannot change it.

```ts
import { expect, test } from "vitest"
import { oneLine } from "../oneLine.js"

test("the empty string stays empty", () => {
  expect(oneLine("")).toStrictEqual("")
})

test("each run of spaces, tabs and line breaks becomes one space", () => {
  expect(oneLine("a \t\r\n b")).toStrictEqual("a b")
  expect(oneLine("a\tb\rc\nd  e")).toStrictEqual("a b c d e")
})

test("spaces, tabs and line breaks at the start and the end are removed", () => {
  expect(oneLine("\n a ")).toStrictEqual("a")
  expect(oneLine("\t\r\n a b \r\n\t")).toStrictEqual("a b")
})

test("a text of only spaces, tabs and line breaks becomes empty", () => {
  expect(oneLine(" \t\r\n \n")).toStrictEqual("")
})

test("other characters stay, including the no-break space at the start and the end", () => {
  expect(oneLine("\u00a0a\u00a0\u00a0b\u00a0")).toStrictEqual("\u00a0a\u00a0\u00a0b\u00a0")
  expect(oneLine(" \u00a0 a \u00a0 ")).toStrictEqual("\u00a0 a \u00a0")
  expect(oneLine("\va\f\u2028b\u2029")).toStrictEqual("\va\f\u2028b\u2029")
})
```

**Step 2: see it fail.** Run `npm run test:factory`. Expected: `shared/test/oneLine.spec.ts` fails because `../oneLine.js` cannot be found. All other tests pass.

**Step 3: implement** `shared/oneLine.ts`:

```ts
// Puts a text on one line. Only space, tab, CR and LF count as blank, so trim()
// and \s are not used: both would also match the no-break space.
export function oneLine(text: string): string {
  // After the first step at most one space is left at each end.
  return text.replace(/[ \t\r\n]+/g, " ").replace(/^ | $/g, "")
}
```

**Step 4: see it pass.** Run `npm run test:factory`. Expected: passes, including the five new tests.

**Step 5: check types and lint.** Run `npm run check:factory`. Expected: passes.

**Commit message:** `feat: add a helper that puts text on one line (KAN-20, #173)`
