# feat: add a helper that makes @names in a text harmless

## Why

Text holding `@name` can notify a person when copied into another tool. No shared helper prevents this.

## What changed

Planned: a new shared helper puts an invisible zero width space after an `@` that stands before a letter or digit. New unit tests cover it. The website and server do not use it yet.

## How verified

Not built yet. The plan is to run the new unit tests with the project's test command and to run the project's build check.

## Risk and rollback

Low risk, since nothing uses the helper yet. An email address passed through it would also get the invisible character. A plain revert of the commit removes it.

## Out of scope

Using the helper in the website or the server.
