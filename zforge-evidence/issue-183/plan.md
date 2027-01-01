# Plan: mask classic GitHub tokens (issue-183)

Spec: `zforge-evidence/issue-183/spec.md`. Tier: medium. Both open questions use their defaults:
a longer run becomes one `ghp_***`, and the test file holds invented tokens as whole strings.

### Task 1: Developers can hide classic GitHub tokens in any text

Covers acceptance criteria 1 to 7.

Files (both new; no existing file or test changes):

- `shared/test/maskTokens.spec.ts`
- `shared/maskTokens.ts`

**Step 1: install.** Run `npx --yes pnpm@10 install --frozen-lockfile`. Expected: it passes.

**Step 2: write the failing test** in `shared/test/maskTokens.spec.ts`.

The plan leaves out the prefix of the token constants on purpose, so this file holds no whole token.
In the test file, write each constant as ONE whole string literal: the four characters `ghp_`, then the body.
Do not join the parts in code (the spec asks for whole strings).

| Constant | Body after `ghp_` | Body length |
| --- | --- | --- |
| `FIRST` | `q7Rk2mVx9TbL4nWz8HcJ3pYd6FsG1aQe5uKo` | 36 |
| `SECOND` | `Zt4Bw8Nq1XrM6vPj3KyD9hSg2CfL7oAe5iUx` | 36 |
| `SHORT` | `q7Rk2mVx9TbL4nWz8HcJ3pYd6FsG1aQe5uK` | 35 |
| `LONG` | `Zt4Bw8Nq1XrM6vPj3KyD9hSg2CfL7oAe5iUxm3Xz` | 40 |

The rest of the file, after those four `const` lines (which stand between the imports and `describe`):

```ts
import { describe, expect, test } from "vitest"
import { maskTokens } from "../maskTokens.js"

describe("maskTokens", () => {
  test("returns an empty string for an empty string", () => {
    expect(maskTokens("")).toStrictEqual("")
  })

  test("masks a token of 36 letters or digits", () => {
    expect(maskTokens(FIRST)).toStrictEqual("ghp_***")
  })

  test("keeps the text before and after a token", () => {
    expect(maskTokens(`key=${FIRST}; done`)).toStrictEqual("key=ghp_***; done")
  })

  test("masks every token, also two written back to back", () => {
    expect(maskTokens(`a ${FIRST}\nb ${SECOND}`)).toStrictEqual("a ghp_***\nb ghp_***")
    expect(maskTokens(`${FIRST}${SECOND}`)).toStrictEqual("ghp_***ghp_***")
  })

  test("leaves a text that is too short to be a token", () => {
    expect(maskTokens(SHORT)).toStrictEqual(SHORT)
    expect(maskTokens(`${SHORT} end`)).toStrictEqual(`${SHORT} end`)
  })

  test("masks a longer run as one token", () => {
    expect(maskTokens(LONG)).toStrictEqual("ghp_***")
  })

  test("masks a token with other characters directly before it", () => {
    expect(maskTokens(`x${FIRST}`)).toStrictEqual("xghp_***")
  })

  test("matches the prefix in lower case only", () => {
    const upper = FIRST.replace("ghp_", "GHP_")
    expect(maskTokens(upper)).toStrictEqual(upper)
  })
})
```

**Step 3: see it fail.** Run `npm run test:factory`. Expected: `shared/test/maskTokens.spec.ts` fails because
`../maskTokens.js` cannot be found.

**Step 4: implement** `shared/maskTokens.ts`:

```ts
// Replaces each classic GitHub token in a text with ghp_***. Other token kinds are not masked.
export function maskTokens(text: string): string {
  // The lookahead ends a match before a following ghp_, so tokens written back to back are both masked.
  return text.replace(/ghp_(?:(?!ghp_)[A-Za-z0-9]){36,}/g, "ghp_***")
}
```

**Step 5: see it pass.** Run `npm run test:factory`. Expected: all tests pass, including the new file.

**Step 6: check.** Run `npm run check:factory`. Expected: it passes.

**Step 7: commit.** Message: `feat: add a helper that masks GitHub tokens (issue-183, KAN-20)`

## Notes for the builder

- The key scan may hold the change because of the test strings. That is expected and accepted in the spec.
  Do not split, encode or otherwise disguise the strings to get past it. A person decides on each finding.
- If GitHub refuses the push, do not work around it; a person decides how to go on.
- Nothing else imports the helper (non-goal), and no document changes.
