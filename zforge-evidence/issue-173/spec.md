# Add a helper that puts text on one line (issue-173, #173, KAN-20)

## Problem

A paste name can be long or contain line breaks.
A list of pastes has no shared helper that puts such a name on one line.

## Goals

- Text with line breaks or tabs comes out as a single line.
- Several spaces or line breaks in a row become one space.
- Blank space at the start and the end disappears.
- All other characters stay as they are, including the no-break space.

## Non-goals

- The worker and the frontend do not use the helper yet, so nothing changes on screen.
- Long text is not shortened.
- Other kinds of blank or break characters are not changed.

## Design

Add `shared/oneLine.ts`, exporting `oneLine(text: string): string`.
It is a pure function with no new dependency.

It works in two steps:

1. Replace each run of space, tab, carriage return and line feed with one space.
2. Remove the space left at the start and at the end.

Only those four characters count as blank.
The built-in `trim()` and the `\s` pattern are not used, because both also match the no-break space.

Add tests in `shared/test/oneLine.spec.ts`.

## Alternatives

- `text.split(/\s+/).join(" ")` or `trim()`: shorter, but both change no-break spaces, which the ticket forbids.
- Extend the existing middle-shortening helper: rejected, because it has a different job and the ticket asks for a separate helper.

## Acceptance criteria

1. `oneLine("")` returns an empty string.
2. Each run of spaces, tabs, carriage returns and line feeds becomes one space, so `"a \t\r\n b"` gives `"a b"`.
3. Spaces, tabs and line breaks at the start and the end are removed, so `"\n a "` gives `"a"`.
4. A text of only spaces and line breaks gives an empty string.
5. Other characters, including the no-break space (U+00A0), are returned unchanged, also at the start and the end.
6. Unit tests in `shared/test/` cover each of the criteria 1 to 5.

## Risks and rollback

The risk is very low, because no existing code calls the helper.
To roll back, revert the change.

## Assumptions

- "Line breaks" means carriage return and line feed, as the ticket lists them.
- Vertical tab, form feed and Unicode line separators count as other characters and stay.

## Open questions

None.
