import { expect, test } from "vitest"
import { countColumns } from "../countColumns.js"

test("the empty string has no columns", () => {
  expect(countColumns("")).toStrictEqual(0)
})

test("each comma separates two columns", () => {
  expect(countColumns("a")).toStrictEqual(1)
  expect(countColumns("a,b,c")).toStrictEqual(3)
})

test("a comma between double quotes does not start a new column", () => {
  expect(countColumns('"x,y",z')).toStrictEqual(2)
})

test("empty columns count, including one at the end", () => {
  expect(countColumns("a,,b")).toStrictEqual(3)
  expect(countColumns("a,")).toStrictEqual(2)
})
