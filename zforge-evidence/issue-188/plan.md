# Plan: Add a helper that compares client versions (issue-188)

**Goal:** A developer can ask whether a client version is older than a minimum version.

**Tier:** medium. One task.

**Constraints**

- `semver` is exactly `7.3.7`, with no `^` or `~`. Do not raise it, even if the security scan holds the change. A person decides that.
- `pnpm-lock.yaml` is changed only by `npx --yes pnpm@10 install`, never by hand.
- No use of the helper in `worker/` or `frontend/`.
- The only project commands are `npx --yes pnpm@10 install`, `npm run test:factory` and `npm run check:factory`.

### Task 1: A developer can check whether a client version is too old

**Files**

- Create: `shared/test/clientVersion.spec.ts`
- Create: `shared/clientVersion.ts`
- Modify: `package.json` (`dependencies`, `devDependencies`)
- Modify: `pnpm-lock.yaml` (by the install command only)

**Interface:** `isOlderClient(version: string, minimum: string): boolean`

**Acceptance criteria covered:** 1 to 6.

- [ ] **Step 1: Write the failing test** in `shared/test/clientVersion.spec.ts`:

```ts
import { describe, expect, test } from "vitest"
import { isOlderClient } from "../clientVersion.js"

describe("isOlderClient", () => {
  test("is true for a version below the minimum", () => {
    expect(isOlderClient("1.2.3", "1.3.0")).toStrictEqual(true)
  })

  test("is false for the minimum itself", () => {
    expect(isOlderClient("1.3.0", "1.3.0")).toStrictEqual(false)
  })

  test("is false for a version above the minimum", () => {
    expect(isOlderClient("1.10.0", "1.9.0")).toStrictEqual(false)
  })

  test("counts a text that is no version as older", () => {
    for (const text of ["", "abc", "1.2"]) {
      expect(isOlderClient(text, "1.3.0")).toStrictEqual(true)
    }
  })

  test("accepts a leading v and surrounding spaces", () => {
    expect(isOlderClient("v1.3.0", "1.3.0")).toStrictEqual(false)
    expect(isOlderClient(" 1.3.0 ", "1.3.0")).toStrictEqual(false)
  })

  test("counts a pre-release as older than its release", () => {
    expect(isOlderClient("1.3.0-beta", "1.3.0")).toStrictEqual(true)
  })

  test("raises an error for a readable version when the minimum is no version", () => {
    expect(() => isOlderClient("1.2.3", "abc")).toThrow("Invalid Version")
  })

  test("counts an unreadable version as older even when the minimum is no version", () => {
    expect(isOlderClient("abc", "abc")).toStrictEqual(true)
  })
})
```

- [ ] **Step 2: Run** `npm run test:factory`. Expected: `shared/test/clientVersion.spec.ts` fails because `../clientVersion.js` cannot be found. All other tests pass.

- [ ] **Step 3: Add the packages** in `package.json`.
  - In `dependencies`, after `"react-dom"`, add `"semver": "7.3.7",`.
  - In `devDependencies`, after `"@types/node"`, add `"@types/semver": "^7.7.1",`.

- [ ] **Step 4: Run** `npx --yes pnpm@10 install`. Expected: it passes and `pnpm-lock.yaml` now lists `semver@7.3.7` and `@types/semver`. The other `semver` versions (6.3.1, 7.8.5) stay. If pnpm refuses to change the lock file (for example `ERR_PNPM_OUTDATED_LOCKFILE`), do not edit it by hand and do not try other commands. Say in `zforge-work/say.md` that a person must update the lock file, and list what could not be run.

- [ ] **Step 5: Write the helper** in `shared/clientVersion.ts`:

```ts
// Only the two single functions are imported, so no code that reads version ranges is used.
import lt from "semver/functions/lt.js"
import valid from "semver/functions/valid.js"

/** Whether `version` is older than `minimum`. A text that is no version counts as older. */
export function isOlderClient(version: string, minimum: string): boolean {
  // `valid` in semver 7.3.7 does not skip surrounding spaces itself.
  const text = version.trim()
  if (valid(text) === null) return true
  return lt(text, minimum)
}
```

- [ ] **Step 6: Run** `npm run test:factory`. Expected: passes, including all tests in `clientVersion.spec.ts`.

- [ ] **Step 7: Run** `npm run check:factory`. Expected: passes.

- [ ] **Step 8: Check the lock file.** Run `npx --yes pnpm@10 install` again. Expected: passes and `pnpm-lock.yaml` does not change.

- [ ] **Step 9: Commit**

```
feat: Add a helper that compares client versions (KAN-20, issue-188)
```

## Criteria map

| Criterion | Where |
| --- | --- |
| 1, 2, 3 | Step 1 tests, step 5 helper |
| 4 | Step 3 |
| 5 | Steps 4 and 8 |
| 6 | Step 1 |
