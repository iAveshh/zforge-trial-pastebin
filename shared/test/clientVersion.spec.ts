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
