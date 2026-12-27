import { expect, test } from "vitest"
import { oneLine } from "../oneLine.js"

test("the empty string stays empty", () => {
  expect(oneLine("")).toStrictEqual("")
})

test("each run of spaces, tabs and line breaks becomes one space", () => {
  expect(oneLine("a \t\r\n b")).toStrictEqual("a b")
  expect(oneLine("a\tb\rc\nd  e")).toStrictEqual("a b c d e")
})

test("spaces, tabs and line breaks at the start and the end are removed", () => {
  expect(oneLine("\n a ")).toStrictEqual("a")
  expect(oneLine("\t\r\n a b \r\n\t")).toStrictEqual("a b")
})

test("a text of only spaces, tabs and line breaks becomes empty", () => {
  expect(oneLine(" \t\r\n \n")).toStrictEqual("")
})

test("other characters stay, including the no-break space at the start and the end", () => {
  expect(oneLine("\u00a0a\u00a0\u00a0b\u00a0")).toStrictEqual("\u00a0a\u00a0\u00a0b\u00a0")
  expect(oneLine(" \u00a0 a \u00a0 ")).toStrictEqual("\u00a0 a \u00a0")
  expect(oneLine("\va\f\u2028b\u2029")).toStrictEqual("\va\f\u2028b\u2029")
})
