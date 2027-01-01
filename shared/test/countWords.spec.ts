import { expect, test } from "vitest"
import { countWords } from "../countWords.js"

test("the empty string has no words", () => {
  expect(countWords("")).toStrictEqual(0)
})

test("a text of only white space has no words", () => {
  expect(countWords(" \n\t ")).toStrictEqual(0)
})

test("spaces and line breaks separate words", () => {
  expect(countWords("one two\nthree")).toStrictEqual(3)
})

test("several white space characters in a row count as one separator", () => {
  expect(countWords("a  \t\n b")).toStrictEqual(2)
})

test("white space at the start or end adds no word", () => {
  expect(countWords("  a b \n")).toStrictEqual(2)
})
