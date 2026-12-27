import { expect, test } from "vitest"
import { escapeTableCell } from "../escapeTableCell.js"
import { unescapeTableCell } from "../unescapeTableCell.js"

test("the empty string stays empty", () => {
  expect(unescapeTableCell("")).toStrictEqual("")
})

test("each escaped pipe becomes a pipe", () => {
  expect(unescapeTableCell(String.raw`a\|b`)).toStrictEqual("a|b")
  expect(unescapeTableCell(String.raw`\|\|`)).toStrictEqual("||")
})

test("only the one backslash before a pipe is removed", () => {
  expect(unescapeTableCell(String.raw`a\\|b`)).toStrictEqual(String.raw`a\|b`)
})

test("a backslash that is not before a pipe stays", () => {
  expect(unescapeTableCell(String.raw`a\b`)).toStrictEqual(String.raw`a\b`)
})

test("a backtick stays", () => {
  expect(unescapeTableCell("a`\\|b")).toStrictEqual("a`|b")
})

test("a simple name survives escaping and unescaping", () => {
  expect(unescapeTableCell(escapeTableCell("x|y"))).toStrictEqual("x|y")
})
