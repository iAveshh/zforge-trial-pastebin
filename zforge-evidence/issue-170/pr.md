# feat: add a helper that undoes the Markdown table escape

## Why

A paste name can be escaped for a Markdown table cell, but nothing turns the cell back into text.

## What changed

Planned: a shared helper that removes the one backslash before each pipe, with unit tests. Nothing uses it yet.

## How verified

Not built yet. The plan is to write unit tests for each acceptance criterion first, then run the test and check commands.

## Risk and rollback

Small risk, because nothing uses the helper. A name with a backslash directly before a pipe does not come back exactly. Revert the pull request to roll back.

## Out of scope

Using the helper in the worker or the frontend, and changing the escape helper.
