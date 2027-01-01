# Add a helper that masks GitHub tokens

## Why

A paste can hold a GitHub token by mistake. No shared helper hides it yet.

## What changed

Planned: a new shared helper that replaces each classic GitHub token in a text with `ghp_***`. New unit tests cover it. The site does not use it yet.

## How verified

Not built yet. Plan: run the unit tests for each acceptance criterion, then the project's test and check commands.

## Risk and rollback

The invented test tokens may be held by the scan for leaked keys, and a person then clears each finding. A plain revert removes the new files. No stored data changes. The test tokens remain in git history.

## Out of scope

Using the helper in the worker or the frontend, and masking other token kinds.
