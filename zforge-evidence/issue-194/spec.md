# Show a byte rate in words (issue-194, #194, KAN-20)

## Problem

Byte rates appear as plain numbers. A reader cannot tell at a glance whether a rate is in kilobytes or megabytes. No shared helper writes a rate in words yet.

## Goals

- A byte rate can be shown in words, such as "1 KB/s".
- A rate of zero shows as "0 B/s".
- A negative or unreadable rate shows nothing, instead of a wrong number.

## Non-goals

- The worker and the frontend keep their current plain numbers. No caller uses the new helper yet.
- No stored or transferred data changes.
- No new package is added.

## Design

Add one helper, `shared/rateText.ts`, that exports `rateText(bytesPerSecond: number): string`. It follows the pattern of the existing `durationText` helper in the same folder. Its unit test goes in `shared/test/rateText.spec.ts`, beside the other tests.

How the helper works:

1. If the number is negative or not finite, return an empty string.
2. For each unit, from the largest (TB) down to KB, divide the rate by the unit's size (base 1024) and round the result to one decimal place. Use the first unit whose result is at least 1. Ties round up.
3. If no unit gives at least 1, use B and round the rate itself to one decimal place.
4. Write the number without a trailing ".0", then the unit and "/s".

Existing documents and tests: a search found no use of a rate in words, so no document or test becomes wrong.

## Alternatives

- Add a package for byte sizes. Rejected: a new dependency needs a person's review, and this helper is small.
- Use `Intl.NumberFormat` with a byte unit. Rejected: it gives its own unit names, which may not match the short "KB/s" the ticket asks for, and the output can differ between runtimes.

## Acceptance criteria

1. `rateText(1024)` returns "1 KB/s".
2. `rateText(0)` returns "0 B/s".
3. A negative number returns an empty string.
4. NaN, Infinity and -Infinity each return an empty string.
5. A value is rounded to one decimal place, so `rateText(1536)` returns "1.5 KB/s".
6. The unit is chosen after rounding, so `rateText(1023.96)` returns "1 KB/s".
7. A unit test for the helper passes in the project's test run.

## Risks and rollback

- Low risk. The helper is new and has no caller, so the running app does not change.
- Rollback: a plain revert of the commit works. It removes the two added files, and nothing imports them.
- No protected file is changed.

## Assumptions

- Units use base 1024, so 1 KB is 1024 bytes. The ticket's example, 1024 giving "1 KB/s", implies this.
- Rates beyond TB/s stay in TB/s, so 2048 TB/s is shown as "2048 TB/s".
- A rate below 1 B/s keeps one decimal place, so 0.5 B/s is shown as "0.5 B/s".
- Ties at the rounding point round up, so 1280 bytes per second is shown as "1.3 KB/s".
- The Jira key KAN-20 from the ticket matches the project key KAN in `zforge.yaml`.

## Open questions

None.
