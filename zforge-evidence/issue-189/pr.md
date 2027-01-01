# Add a helper that writes durations in words

## Why

A number of seconds is hard to read. No shared helper turns it into words.

## What changed

Planned, not built yet:

- A shared helper that writes 60 seconds as "1 minute" and 7200 seconds as "2 hours".
- A negative or endless value gives an empty text.
- The `ms` package and its types are added to the project.
- Unit tests for the helper.

## How verified

Not built yet. The plan is to run the unit tests, the lint check and the type check. The lock file will be updated by an install.

## Risk and rollback

Risk is low, because nothing uses the helper yet. No stored data changes. A plain revert of the commit removes it, followed by a new install.

## Out of scope

No use of the helper in the worker or the frontend.
