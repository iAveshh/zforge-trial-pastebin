import { describe, expect, test } from "vitest"
import { maskTokens } from "../maskTokens.js"

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
const PREFIX = "ghp_"

// Made-up tokens are put together when the test runs, so the file holds no whole token.
function madeUpToken(length: number): string {
  const body = Array.from({ length }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join("")
  return PREFIX + body
}

const FIRST = madeUpToken(36)
const SECOND = madeUpToken(36)
const SHORT = madeUpToken(35)
const LONG = madeUpToken(40)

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

  test("masks a token that ends in ghp before an underscore", () => {
    for (const length of [36, 37, 38]) {
      const token = madeUpToken(length - 3) + "ghp"
      expect(maskTokens(`${token}_old`)).toStrictEqual("ghp_***_old")
    }
  })

  test("keeps a short text that follows a token", () => {
    expect(maskTokens(`${FIRST}ghp_abc`)).toStrictEqual("ghp_***ghp_abc")
  })

  test("masks a token written directly after a text that is too short", () => {
    for (const length of [33, 34, 35]) {
      const short = madeUpToken(length)
      expect(maskTokens(`${short}${SECOND}`)).toStrictEqual(`${short}ghp_***`)
    }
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
