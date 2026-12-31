# Add a helper that makes @names in a text harmless (issue-179, #179, KAN-20)

## Problem

A paste can hold names written as `@name`. When copied into another tool, such a name can notify a person. The project has no shared helper that prevents this.

## Goals

- A name such as `@octocat` gets an invisible character after the `@`, so it no longer reads as a mention.
- A lone `@`, before a space or at the end, stays as it was.
- An HTML comment stays as it was, including any `@name` inside it.
- Nothing changes yet in the website or the server.

## Non-goals

- No use of the helper in the worker or the frontend.
- No removal or escaping of HTML, Markdown or other text.
- No reading of Markdown, such as code blocks.

## Design

This adds two new files and changes no existing file.

- New `shared/hideMentions.ts` exports `hideMentions(text: string): string`.
- One regular expression matches either a whole HTML comment or an `@` directly followed by a letter or digit: `/<!--(?:-?>|[\s\S]*?--!?>)|@(?=[\p{L}\p{N}])/gu`.
- A comment ends at `-->` or `--!>`, as in a browser.
- A matched comment is returned unchanged. A matched `@` becomes `@` plus U+200B. A comment may span several lines.
- The short forms `<!-->` and `<!--->` count as complete comments, so a name after them is still handled.
- The zero width space is written as the escape `\u200B` in the source, not as an invisible character.
- New `shared/test/hideMentions.spec.ts` covers each acceptance criterion. The existing test setup already picks up this folder.

No document and no existing test becomes wrong. No stored data changes.

## Alternatives

- Treat comments like any other text: the person asking for this revision said names in comments stay.
- Remove the `@`: this changes what the reader sees.
- Parse the text as HTML or Markdown: more code than this small helper needs.
- Count only the letters A to Z and the digits 0 to 9: the ticket says "a letter or a digit", which is wider.

## Acceptance criteria

1. `hideMentions("")` returns an empty string.
2. `hideMentions("hi @octocat")` returns `"hi @\u200Boctocat"`, and an `@` right before a digit is treated the same way.
3. An `@` before a space, or at the end of the text, stays unchanged.
4. An HTML comment stays unchanged, including an `@name` inside it and when it spans several lines.
5. An `@name` before or after an HTML comment, including the short form `<!-->`, still gets the zero width space.
6. Unit tests in `shared/test/` cover criteria 1 to 5.

## Risks and rollback

- The changed text holds an invisible character. An email address such as `a@example.com` gets it too, so a copy of it would not work as an address.
- A name inside a comment stays live. A tool that shows or reads comment text could still notify that person.
- The helper does not read Markdown. A comment written inside a code block is visible there, yet its names stay unchanged.
- A text with very many unclosed comment openings would be slow to process. Nothing uses the helper yet.
- The revision request also asked to quote an example holding a real mention and a hidden approval marker in a comment. It was not quoted, because it could notify a person and look like an approval.
- Rollback: a plain revert of the commit removes both new files. Nothing else depends on them.

## Assumptions

- An `@name` inside an HTML comment stays unchanged.
- A comment opening that is never closed is not a comment, so names after it are handled.
- "A letter or a digit" includes letters and digits of any alphabet, such as `é`.
- An `@` before any other character, such as `_`, `.` or another `@`, stays unchanged.

## Open questions

None.
