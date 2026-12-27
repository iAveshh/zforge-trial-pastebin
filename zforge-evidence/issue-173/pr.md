# feat: add a helper that puts text on one line

## Why

A paste name can be long or contain line breaks. A list of pastes had no shared helper that puts such a name on one line.

## What changed

Users see no change yet; this adds a shared building block for showing text on one line.

- Each run of spaces, tabs and line breaks becomes one space.
- Blank space at the start and the end is removed.
- All other characters stay, including the no-break space (a space that keeps two words together).
- Unit tests come with it.

## How verified

The project tests and checks passed. The diff was read for correctness and security, with no findings.

- AC1: Test "the empty string stays empty" - passed
- AC2: Test "each run of spaces, tabs and line breaks becomes one space" - passed
- AC3: Test "spaces, tabs and line breaks at the start and the end are removed" - passed
- AC4: Test "a text of only spaces, tabs and line breaks becomes empty" - passed
- AC5: Test "other characters stay, including the no-break space at the start and the end" - passed
- AC6: The five tests in oneLine.spec.ts cover criteria 1 to 5 - passed

## Risk and rollback

- Very low risk, because nothing uses the helper yet.
- **Not checked:** nothing was tried on screen, because no screen uses the helper. The unit tests cover its behaviour.
- **To undo:** revert the change. No data needs to be restored.

## Out of scope

- Using the helper in the worker or the frontend.
- Shortening long text.
- Changing other kinds of blank or break characters.

## Project template

### What changed

A new shared helper puts text on one line. Nothing on screen uses it yet.

### How to test

Run `npm run test:factory`.

- [x] The tests cover the change
