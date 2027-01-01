# feat: add a helper that counts words

## Why

Some places need to know how many words a paste has. No shared helper counts them yet.

## What changed

Planned: one new shared helper that counts words separated by white space, with its tests. Nothing uses it yet.

## How verified

Not built yet. The plan is to add unit tests for empty text, blank text, mixed and repeated white space, and white space at the ends. Then run the project's tests and checks.

## Risk and rollback

Very low risk, because nothing uses the helper. A plain revert of the commit removes it. No stored data changes.

## Out of scope

Using the helper in the worker or the frontend. Language-aware word splitting.
