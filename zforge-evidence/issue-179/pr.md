# feat: add a helper that makes @names in a text harmless

## Why

Text holding `@name` can notify a person when copied into another tool. No shared helper prevents this.

## What changed

Planned: a new shared helper puts an invisible zero width space after an `@` that stands before a letter or digit. HTML comments stay unchanged, including names inside them. New unit tests cover it. The website and server do not use it yet.

## How verified

Not built yet. The plan is to write new unit tests and run them with the project's test command.

## Risk and rollback

Low risk, since nothing uses the helper yet. Names inside HTML comments stay live. An email address passed through it would get the invisible character. A plain revert of the commit removes it.

## Out of scope

Using the helper in the website or the server.
