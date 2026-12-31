# Add a helper that makes @names in a text harmless (issue-179, #179, KAN-20)

## Problem

A paste can hold names written as `@name`. When copied into another tool, such a name can notify a person. The project has no shared helper that prevents this.

## Goals

- A name such as `@octocat` gets an invisible character after the `@`, so it no longer reads as a mention.
- A lone `@`, before a space or at the end, stays as it was.
- An HTML comment such as `<!-- note -->` stays as it was.
- Nothing changes yet in the website or the server.

## Non-goals

- No use of the helper in the worker or the frontend.
- No removal or escaping of HTML, Markdown or other text.

## Design

This adds two new files and changes no existing file.

- New `shared/hideMentions.ts` exports `hideMentions(text: string): string`. It replaces every `@` that is directly followed by a letter or a digit with `@` plus U+200B. One regular expression does this: `text.replace(/@(?=[\p{L}\p{N}])/gu, "@\u200B")`. Letters and digits of any alphabet count.
- The zero width space is written as the escape `\u200B` in the source, not as an invisible character.
- HTML comments need no special handling. The function does not parse the text.
- New `shared/test/hideMentions.spec.ts` covers each acceptance criterion. The existing test setup already picks up this folder.

No document and no existing test becomes wrong. No stored data changes.

## Alternatives

- Remove the `@`: this changes what the reader sees.
- Skip HTML comments and code blocks: this needs parsing, and copied text may still notify from there.
- Count only the letters A to Z and the digits 0 to 9: the ticket says "a letter or a digit", which is wider.

## Acceptance criteria

1. `hideMentions("")` returns an empty string.
2. `hideMentions("hi @octocat")` returns `"hi @\u200Boctocat"`, and an `@` right before a digit is treated the same way.
3. An `@` before a space, or at the end of the text, stays unchanged.
4. A text holding the HTML comment `<!-- note -->` keeps that comment unchanged.
5. Unit tests in `shared/test/` cover criteria 1 to 4.

## Risks and rollback

- The changed text holds an invisible character. An email address such as `a@example.com` gets it too, so a copy of it would not work as an address. Nothing uses the helper yet.
- The helper follows the rule in the ticket only. It does not promise that every other tool ignores the name.
- Rollback: a plain revert of the commit removes both new files. Nothing else depends on them.

## Assumptions

- "A letter or a digit" includes letters and digits of any alphabet, such as `é`.
- An `@` before any other character, such as `_`, `.` or another `@`, stays unchanged.

## Open questions

- Should an `@name` inside an HTML comment also be made harmless? **If you approve:** yes, the same rule applies everywhere, and a comment without such a name stays unchanged.
