# Add a helper that counts words (issue-182, #182, KAN-20)

## Problem

Some places need to know how many words a paste has. No shared helper counts them.

## Goals

- A developer can ask one shared helper how many words a text has.
- An empty or blank text counts as zero words.
- Spaces, tabs and line breaks all separate words, however many stand in a row.
- Tests show each of these behaviours.

## Non-goals

- No use of the helper in the worker or the frontend yet.
- No language-aware word splitting, for example for Chinese or Japanese text.
- No change to anything a user of the site sees.

## Design

This adds one new helper and its new test. No existing file changes.

- New `shared/countWords.ts` exports `countWords(text: string): number`.
- A word is a run of characters that are not white space. White space is what JavaScript's `\s` matches.
- Approach: count the matches of `/\S+/g`, and return 0 when there is no match. Leading and trailing white space then need no special case.
- New `shared/test/countWords.spec.ts` covers each acceptance criterion, in the style of `shared/test/countLines.spec.ts`.

No existing document or test becomes wrong. Nothing calls the helper, and no document lists the shared helpers.

## Alternatives

- Trim the text and split it on `/\s+/`. It needs an extra check, because splitting an empty text gives one empty part.
- Use `Intl.Segmenter` for language-aware counting. The ticket defines words by white space, so this would give other results.

## Acceptance criteria

- `countWords("")` returns 0.
- A text of only white space, such as `" \n\t "`, returns 0.
- `countWords("one two\nthree")` returns 3.
- Several white space characters in a row count as one separator: `countWords("a  \t\n b")` returns 2.
- White space at the start or end of a text adds no word: `countWords("  a b \n")` returns 2.
- Unit tests in `shared/test/` cover each criterion above.

## Risks and rollback

The risk is very low, because nothing uses the helper yet. No stored data changes. A plain revert of the commit removes both new files and is a complete rollback. A later change that starts using the helper would have to be reverted first.

## Assumptions

- Punctuation that stands alone counts as a word: `"a - b"` gives 3, because only white space separates words.
- Text written without spaces between words counts as one word per unbroken run.

## Open questions

None.
