# Show a byte rate in words (issue-194)

## Why

Byte rates show as plain numbers, so a reader cannot tell kilobytes from megabytes at a glance. No shared helper writes them in words yet.

## What changed

Planned: a new shared helper that turns a byte rate into words, such as "1 KB/s", with a unit test. Zero gives "0 B/s". A negative or unreadable rate gives an empty string. No screen uses the helper yet.

## How verified

Not built yet. The plan is to run the unit test for the helper and the project's build check.

## Risk and rollback

Low risk: the helper is new and nothing calls it. A plain revert of the commit works, since it only removes the added files.

## Out of scope

The worker and the frontend keep their plain numbers. Using the helper there is a later change.
