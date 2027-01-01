# Add a helper that masks GitHub tokens (issue-183, #183, KAN-20)

## Problem

A paste can hold a GitHub token by mistake. The project has no shared helper that hides such a token.

## Goals

- A developer can pass a text to the helper and get it back with classic GitHub tokens hidden.
- Each hidden token reads `ghp_***`.
- All other text stays as it was, also with several tokens in one text.
- A text that is too short to be a token stays unchanged.

## Non-goals

- The worker and the frontend do not use the helper yet, so a user of the site notices nothing.
- Other token kinds are not masked, for example those starting `gho_`, `ghs_` or `github_pat_`.
- The helper does not check whether a token is real or still works.

## Design

- New file `shared/maskTokens.ts` exports `maskTokens(text: string): string`.
- It replaces every match with `ghp_***`. A match is `ghp_` followed by 36 or more ASCII letters or digits.
- A match stops before a following `ghp_`, so two tokens written back to back are both masked. A suitable pattern is `/ghp_(?:(?!ghp_)[A-Za-z0-9]){36,}/g`.
- The prefix is matched in lower case only. A token is also masked when other characters stand directly before it.
- New file `shared/test/maskTokens.spec.ts` holds the unit tests, in the style of the other tests in that folder.
- The test tokens are invented, of full length, random looking, and written as whole strings.
- The key scan may hold the change because of these strings. zforge may then give the builder a fix run, and a person decides on each finding.
- No document and no existing test becomes wrong.

## Alternatives

- Mask exactly 36 characters: rejected, because the rest of a longer run would stay readable.
- Put each test token together from parts: not chosen. It would keep the key scan from seeing the strings, and the project's check should not be sidestepped without a person's say.
- Mask every GitHub token kind: rejected, because the ticket asks for the classic kind.

## Acceptance criteria

1. `maskTokens("")` returns an empty string.
2. `ghp_` followed by 36 letters or digits becomes `ghp_***`.
3. Text before and after a token stays unchanged.
4. Several tokens in one text are all masked, including two written back to back.
5. `ghp_` followed by 35 or fewer letters or digits stays unchanged.
6. `ghp_` followed by more than 36 letters or digits becomes a single `ghp_***`.
7. Unit tests in `shared/test/` cover criteria 1 to 6 with invented, random looking tokens of full length.

## Risks and rollback

- The key scan is set to hold a change with a found key, and it may read the invented test tokens as real. A person then answers each finding with `/zforge allow <id> <reason>`, giving "false alarm" as the reason.
- The tokens stay in the branch history, also if a later commit removes them. They were never issued, so they give no access.
- GitHub may refuse a push that looks like it holds a token. A person would then have to decide how to go on.
- The helper misses tokens of other kinds, so it must not be read as a full secret filter.
- Rollback: a plain revert of the commit removes both new files. Nothing else uses them and no stored data changes. The test tokens remain in git history. Only a rewrite of that history would remove them.

## Assumptions

- Only the classic `ghp_` kind is in scope, because the acceptance criteria name only that one.
- A classic token holds only ASCII letters and digits after the prefix.

## Open questions

- Should a longer run than 36 letters or digits be hidden as a whole? The ticket does not say; criterion 6 follows this answer. **If you approve:** yes, the whole run becomes one `ghp_***`.
- May the test file hold invented tokens as whole strings, readable by anyone with access to the repository, for as long as its history exists? **If you approve:** yes; they open nothing, and a person clears any key scan finding.
