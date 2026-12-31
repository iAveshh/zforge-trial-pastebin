# Plan: a helper that makes @names in a text harmless (issue-179, #179, KAN-20)

Tier: medium. One task. Two new files; no existing file changes. Nothing changes in the website or the server.

## Constraints

- Do not use the helper in `worker/` or `frontend/`.
- Do not remove or escape HTML, Markdown or other text. Do not read Markdown.
- In source, write the zero width space only as the escape `\u200B`, never as the invisible character.
- No existing test or document becomes wrong. `vitest.config.js` (project "Shared") already runs `shared/test/**/*.spec.ts`, and `tsconfig.json` already includes `shared/**/*`.

### Task 1: A shared helper makes @names harmless and leaves hidden comments alone

Covers acceptance criteria 1 to 6.

**Files:**

- Create: `shared/test/hideMentions.spec.ts`
- Create: `shared/hideMentions.ts`

**Interface:** `export function hideMentions(text: string): string`

- [ ] **Step 1: Write the failing test** in `shared/test/hideMentions.spec.ts`:

```ts
import { expect, test } from "vitest"
import { hideMentions } from "../hideMentions.js"

test("the empty string stays empty", () => {
  expect(hideMentions("")).toStrictEqual("")
})

test("an @ right before a letter or a digit gets a zero width space", () => {
  expect(hideMentions("hi @octocat")).toStrictEqual("hi @\u200Boctocat")
  expect(hideMentions("@1user @\u00e9")).toStrictEqual("@\u200B1user @\u200B\u00e9")
})

test("an @ before anything else stays", () => {
  expect(hideMentions("a @ b @")).toStrictEqual("a @ b @")
  expect(hideMentions("@_a @.a")).toStrictEqual("@_a @.a")
  expect(hideMentions("@@a")).toStrictEqual("@@\u200Ba")
})

test("an HTML comment stays, also over several lines", () => {
  expect(hideMentions("<!-- @octocat -->")).toStrictEqual("<!-- @octocat -->")
  expect(hideMentions("<!--\n@octocat\n-->")).toStrictEqual("<!--\n@octocat\n-->")
  expect(hideMentions("<!-- @octocat --!>")).toStrictEqual("<!-- @octocat --!>")
})

test("names before and after a comment are still handled", () => {
  expect(hideMentions("@a <!-- @b --> @c")).toStrictEqual("@\u200Ba <!-- @b --> @\u200Bc")
  expect(hideMentions("<!--> @a -->")).toStrictEqual("<!--> @\u200Ba -->")
  expect(hideMentions("<!---> @a -->")).toStrictEqual("<!---> @\u200Ba -->")
})

test("a comment opening that is never closed is not a comment", () => {
  expect(hideMentions("<!-- @a")).toStrictEqual("<!-- @\u200Ba")
})
```

- [ ] **Step 2: Run it and see it fail**

Run: `npm run test:factory`
Expected: FAIL. `shared/test/hideMentions.spec.ts` cannot resolve `../hideMentions.js`. All other tests pass.

- [ ] **Step 3: Implement** `shared/hideMentions.ts`:

```ts
// Puts a zero width space after each @ that is directly followed by a letter or a digit, so the name after it
// no longer reads as a mention. HTML comments stay as they are.
export function hideMentions(text: string): string {
  // A comment is matched first and returned unchanged. <!--> and <!---> are complete comments.
  return text.replace(/<!--(?:-?>|[\s\S]*?--!?>)|@(?=[\p{L}\p{N}])/gu, (match) => (match === "@" ? "@\u200B" : match))
}
```

- [ ] **Step 4: Run the tests and the check**

Run: `npm run test:factory`
Expected: PASS, including the 6 new tests.

Run: `npm run check:factory`
Expected: passes (lint and type check).

- [ ] **Step 5: Commit**

```
feat: add a helper that makes @names harmless (issue-179, KAN-20)
```
