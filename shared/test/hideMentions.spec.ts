import { expect, test } from "vitest"
import { hideMentions } from "../hideMentions.js"

test("the empty string stays empty", () => {
  expect(hideMentions("")).toStrictEqual("")
})

test("an @ right before a letter or a digit gets a zero width space", () => {
  expect(hideMentions("hi @octocat")).toStrictEqual("hi @\u200Boctocat")
  expect(hideMentions("@1user @\u00e9")).toStrictEqual("@\u200B1user @\u200B\u00e9")
})

test("an @ before anything else stays", () => {
  expect(hideMentions("a @ b @")).toStrictEqual("a @ b @")
  expect(hideMentions("@_a @.a")).toStrictEqual("@_a @.a")
  expect(hideMentions("@@a")).toStrictEqual("@@\u200Ba")
})

test("an HTML comment stays, also over several lines", () => {
  expect(hideMentions("<!-- @octocat -->")).toStrictEqual("<!-- @octocat -->")
  expect(hideMentions("<!--\n@octocat\n-->")).toStrictEqual("<!--\n@octocat\n-->")
  expect(hideMentions("<!-- @octocat --!>")).toStrictEqual("<!-- @octocat --!>")
})

test("names before and after a comment are still handled", () => {
  expect(hideMentions("@a <!-- @b --> @c")).toStrictEqual("@\u200Ba <!-- @b --> @\u200Bc")
  expect(hideMentions("<!--> @a -->")).toStrictEqual("<!--> @\u200Ba -->")
  expect(hideMentions("<!---> @a -->")).toStrictEqual("<!---> @\u200Ba -->")
})

test("a comment opening that is never closed is not a comment", () => {
  expect(hideMentions("<!-- @a")).toStrictEqual("<!-- @\u200Ba")
})
