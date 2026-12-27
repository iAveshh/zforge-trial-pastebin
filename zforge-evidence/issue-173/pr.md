# Add a helper that puts text on one line

## Why

A paste name can be long or contain line breaks. A list of pastes has no shared helper that puts it on one line.

## What changed

Planned: a new shared helper that turns runs of spaces, tabs and line breaks into one space and removes them at both ends. No-break spaces and all other characters stay. Unit tests come with it.

## How verified

Not built yet. The plan is to write unit tests for each acceptance criterion, then run the project tests and checks.

## Risk and rollback

Very low risk, because nothing calls the helper yet. Revert the change to roll back.

## Out of scope

Using the helper in the worker or the frontend. Shortening long text.
