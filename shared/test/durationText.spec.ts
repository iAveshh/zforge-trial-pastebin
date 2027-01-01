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
