# Plan: a helper that counts words (issue-182)

Spec: `zforge-evidence/issue-182/spec.md`. One task. Two new files; no existing file changes, and no existing test breaks, because nothing imports the new helper.

### Task 1: Developers can ask one shared helper how many words a text has

Covers every acceptance criterion of the spec.

Files:
- Create: `shared/test/countWords.spec.ts`
- Create: `shared/countWords.ts`

Dependencies, only if `node_modules` is missing: `npx --yes pnpm@10 install --frozen-lockfile`.

1. Write the failing test in `shared/test/countWords.spec.ts`:

```ts
import { expect, test } from "vitest"
import { countWords } from "../countWords.js"

test("the empty string has no words", () => {
  expect(countWords("")).toStrictEqual(0)
})

test("a text of only white space has no words", () => {
  expect(countWords(" \n\t ")).toStrictEqual(0)
})

test("spaces and line breaks separate words", () => {
  expect(countWords("one two\nthree")).toStrictEqual(3)
})

test("several white space characters in a row count as one separator", () => {
  expect(countWords("a  \t\n b")).toStrictEqual(2)
})

test("white space at the start or end adds no word", () => {
  expect(countWords("  a b \n")).toStrictEqual(2)
})
```

2. Run `npm run test:factory`. Expected: `shared/test/countWords.spec.ts` fails, because `../countWords.js` cannot be found. All other tests pass.

3. Implement `shared/countWords.ts`:

```ts
// Number of words in a text. A word is a run of characters that are not white space (`\s`).
export function countWords(text: string): number {
  return text.match(/\S+/g)?.length ?? 0
}
```

4. Run `npm run test:factory`. Expected: passes, including the 5 new tests.

5. Run `npm run check:factory`. Expected: passes.

6. Commit message: `feat: add a shared helper that counts words (issue-182)`
