# Durations in words Implementation Plan (issue-189)

**Goal:** A developer can turn a number of seconds into words, such as "1 minute" or "2 hours".

**Architecture:** One small function in `shared/` passes the number to the npm package `ms`. Nothing calls it yet.

**Tech Stack:** TypeScript, `ms` 2.x, `@types/ms`, Vitest (project "Shared", node environment).

## Global constraints

- `ms` is `^2.1.3` under `dependencies`. `@types/ms` is under `devDependencies`.
- The package's wording is used unchanged: no own rounding or wording. 90 seconds reads "2 minutes", zero reads "0 ms", half a second reads "500 ms" (the approved defaults).
- `shared/parsers.ts` is not changed. The worker and the frontend do not use the helper.
- `pnpm-lock.yaml` is written only by `npx --yes pnpm@10 install`, never by hand.

## Acceptance criteria to task

| Criterion | Covered by |
| --- | --- |
| 1 to 4 (texts and empty results) | Task 1, steps 1 and 5 |
| 5 (`package.json` entries) | Task 1, step 3 |
| 6 (lock file fits) | Task 1, step 4 |
| 7 (unit tests, including the very large number) | Task 1, step 1 |

### Task 1: A developer can write a number of seconds in words

**Files:**
- Create: `shared/durationText.ts`
- Test: `shared/test/durationText.spec.ts`
- Modify: `package.json` (`dependencies`, `devDependencies`), `pnpm-lock.yaml`

**Interfaces:**
- Produces: `durationText(seconds: number): string`

- [ ] **Step 1: Write the failing test**

Create `shared/test/durationText.spec.ts`:

```ts
import { expect, test } from "vitest"
import { durationText } from "../durationText.js"

test("60 seconds is one minute", () => {
  expect(durationText(60)).toStrictEqual("1 minute")
})

test("7200 seconds is two hours", () => {
  expect(durationText(7200)).toStrictEqual("2 hours")
})

test("a negative number gives an empty text", () => {
  expect(durationText(-1)).toStrictEqual("")
})

test("a number that is not finite gives an empty text", () => {
  expect(durationText(NaN)).toStrictEqual("")
  expect(durationText(Infinity)).toStrictEqual("")
  expect(durationText(-Infinity)).toStrictEqual("")
})

test("a number too large to count in milliseconds gives an empty text", () => {
  expect(durationText(Number.MAX_VALUE)).toStrictEqual("")
})

test("the wording of the package is used unchanged", () => {
  expect(durationText(0)).toStrictEqual("0 ms")
  expect(durationText(0.5)).toStrictEqual("500 ms")
  expect(durationText(90)).toStrictEqual("2 minutes")
  expect(durationText(604800)).toStrictEqual("7 days")
})
```

- [ ] **Step 2: Run the test and see it fail**

Run: `npm run test:factory`
Expected: FAIL in `shared/test/durationText.spec.ts`, because `../durationText.js` does not exist. All other tests pass.

- [ ] **Step 3: Declare the packages in `package.json`**

Under `dependencies`, between `"mime"` and `"react"`, add:

```json
    "ms": "^2.1.3",
```

Under `devDependencies`, between `"@testing-library/user-event"` and `"@types/node"`, add:

```json
    "@types/ms": "^2.1.0",
```

- [ ] **Step 4: Update the lock file**

Run: `npx --yes pnpm@10 install`
Expected: passes. Then read `pnpm-lock.yaml`: the root importer (`.:`) lists `ms` with specifier `^2.1.3` under `dependencies` and `@types/ms` with specifier `^2.1.0` under `devDependencies`.

If the command refuses with `ERR_PNPM_OUTDATED_LOCKFILE` (pnpm may freeze the lock file on a build server), do not edit the lock file by hand, and do not change package manager settings (`pnpm-workspace.yaml`, `.npmrc`), not even for a short time: they are protected. Keep the `package.json` entries. Write in `zforge-work/say.md` that a person must run `npx --yes pnpm@10 install --no-frozen-lockfile` on this branch and commit `pnpm-lock.yaml`, and report the change as not finished.

- [ ] **Step 5: Write the helper**

Create `shared/durationText.ts`:

```ts
import ms from "ms"

// A number of seconds in words, such as "2 hours". Empty for a negative or not finite number.
export function durationText(seconds: number): string {
  // The package counts in milliseconds and throws on a number that is not finite.
  const milliseconds = seconds * 1000
  if (seconds < 0 || !Number.isFinite(milliseconds)) return ""
  return ms(milliseconds, { long: true })
}
```

`Number.isFinite(milliseconds)` also covers `NaN`, `Infinity` and a number that overflows when multiplied.

- [ ] **Step 6: Run the tests and the check**

Run: `npm run test:factory`
Expected: passes, including the six tests in `shared/test/durationText.spec.ts`.

Run: `npm run check:factory`
Expected: passes (lint and type check).

- [ ] **Step 7: Commit**

```bash
git add shared/durationText.ts shared/test/durationText.spec.ts package.json pnpm-lock.yaml
git commit -m "feat: add a helper that writes durations in words (KAN-20, issue-189)"
```
