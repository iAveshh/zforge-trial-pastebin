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
