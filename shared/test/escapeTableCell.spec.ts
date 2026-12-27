import { expect, test } from "vitest"
import { escapeTableCell } from "../escapeTableCell.js"

test("the empty string stays empty", () => {
  expect(escapeTableCell("")).toStrictEqual("")
})

test("each pipe is escaped", () => {
  expect(escapeTableCell("a|b")).toStrictEqual(String.raw`a\|b`)
  expect(escapeTableCell("||")).toStrictEqual(String.raw`\|\|`)
})

test("LF and CRLF each become one space", () => {
  expect(escapeTableCell("a\nb")).toStrictEqual("a b")
  expect(escapeTableCell("a\r\nb")).toStrictEqual("a b")
  expect(escapeTableCell("a\n\nb")).toStrictEqual("a  b")
})

test("a lone CR becomes one space", () => {
  expect(escapeTableCell("a\rb")).toStrictEqual("a b")
})

test("backticks are kept as typed", () => {
  expect(escapeTableCell("`a`")).toStrictEqual("`a`")
})

test("backslashes before a pipe cannot cancel the escape", () => {
  expect(escapeTableCell(String.raw`a\|b`)).toStrictEqual(String.raw`a\\\|b`)
  expect(escapeTableCell(String.raw`a\\|b`)).toStrictEqual(String.raw`a\\\\\|b`)
})

test("a very long run of backslashes is handled quickly", () => {
  const run = "\\".repeat(200_000)
  expect(escapeTableCell(run)).toStrictEqual(run)
}, 2000)

test("backslashes not followed by a pipe are kept", () => {
  expect(escapeTableCell(String.raw`a\b\\c`)).toStrictEqual(String.raw`a\b\\c`)
  expect(escapeTableCell("a\\")).toStrictEqual("a\\")
})
