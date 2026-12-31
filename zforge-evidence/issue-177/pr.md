# feat: count the columns in a line of comma-separated text

## Why

A paste can hold a table as comma-separated text. No shared helper says how many columns a line has.

## What changed

Planned: a new shared helper that counts the columns of one line, with unit tests. A comma inside double quotes stays part of its column. Nothing uses the helper yet.

## How verified

Not built yet. The plan is to add unit tests for each acceptance criterion and run the project's tests and build check.

## Risk and rollback

Low risk, because nothing uses the helper yet. No stored data changes. A plain revert removes it completely.

## Out of scope

Using the helper in the worker or the frontend. Splitting a line into values. Other separators.
