import pkg from "../../package.json"
import { expect, test } from "vitest"

// GHSA-c2qf-rxjj-qqgw: semver 7.x before 7.5.2 is open to regular expression denial of service.
test("semver is pinned to a version with the GHSA-c2qf-rxjj-qqgw repair", () => {
  const [major, minor, patch] = pkg.dependencies.semver.split(".").map(Number)
  expect(major).toStrictEqual(7)
  expect(minor * 1000 + patch).toBeGreaterThanOrEqual(5002)
})
