# feat: add a helper that counts words

## Why

Some places need to know how many words a paste has. No shared helper counted them.

## What changed

Developers now have one shared helper that counts the words in a text. Users of the site see no difference.

- Spaces, tabs and line breaks separate words, however many stand in a row.
- Empty or blank text counts as zero words.
- Punctuation that stands alone counts as a word.
- Nothing uses the helper yet.

## How verified

The project's tests and checks passed after merging in the default branch, including the new tests in `countWords.spec.ts`. The change and its security were reviewed by reading the code.

- AC1: Test "the empty string has no words" - passed
- AC2: Test "a text of only white space has no words" - passed
- AC3: Test "spaces and line breaks separate words" - passed
- AC4: Test "several white space characters in a row count as one separator" - passed
- AC5: Test "white space at the start or end adds no word" - passed
- AC6: The tests in `shared/test/countWords.spec.ts` - passed

## Risk and rollback

- Very low risk, because nothing uses the helper yet.
- **Not checked:** behaviour inside the site, since nothing calls the helper. The unit tests cover the helper itself.
- **To undo:** revert the change. No stored data changes, so nothing needs restoring.

## Out of scope

Using the helper in the worker or the frontend. Language-aware word splitting, for example for Chinese or Japanese text.

## Project template

### What changed

A shared helper now counts the words in a text. Users of the site see no difference.

### How to test

Run `npm run test:factory`.

- [x] The tests cover the change
