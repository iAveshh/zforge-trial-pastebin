# Add a helper that writes durations in words (issue-189, #189, KAN-20)

## Problem

The ticket says expiry times are shown as seconds. No shared helper turns a number of seconds into words. The code does word a typed expiry value such as "5m", but it does not take a plain number of seconds.

## Goals

- A developer can turn 60 seconds into "1 minute".
- A developer can turn 7200 seconds into "2 hours".
- A negative or endless value gives an empty text, not an error.
- The project declares the new package it relies on.

## Non-goals

- No use of the helper in the worker or the frontend yet.
- No change to how typed expiry values are worded today.
- No own wording or rounding rules on top of the package.

## Design

- New file `shared/durationText.ts` exports `durationText(seconds: number): string`.
- It returns `""` when `seconds` is negative or not finite.
- It also returns `""` when `seconds * 1000` is no longer finite, because the package throws on that.
- Otherwise it returns `ms(seconds * 1000, { long: true })`. The package counts in milliseconds.
- `package.json`: add `ms` (`^2.1.3`) to `dependencies` and `@types/ms` to `devDependencies`.
- `pnpm-lock.yaml`: update it with `npx --yes pnpm@10 install`. It already holds `ms` 2.1.3 for another package.
- New tests in `shared/test/durationText.spec.ts`.
- `parseExpirationReadable` in `shared/parsers.ts` stays as it is. It words typed values such as "5m".
- No existing document or test becomes wrong.

What the package writes, as a user would read it:

| Seconds | Text |
| --- | --- |
| 0 | "0 ms" |
| 0.5 | "500 ms" |
| 60 | "1 minute" |
| 90 | "2 minutes" |
| 7200 | "2 hours" |
| 604800 | "7 days" |

## Alternatives

- Write the wording by hand, with no new package. Rejected: the ticket asks for `ms`.
- Reuse `parseExpirationReadable`. Rejected: it takes a typed string and never picks a larger unit.
- Use `ms` 3.x, which brings its own types. Rejected: the ticket asks for 2.x with `@types/ms`.

## Acceptance criteria

1. `durationText(60)` returns "1 minute".
2. `durationText(7200)` returns "2 hours".
3. A negative number gives an empty string.
4. `NaN`, `Infinity` and `-Infinity` each give an empty string.
5. `package.json` lists `ms` 2.1.3 or a later 2.x under `dependencies`, and `@types/ms` under `devDependencies`.
6. `pnpm-lock.yaml` fits `package.json`.
7. Unit tests in `shared/test/` cover criteria 1 to 4, and that `durationText(Number.MAX_VALUE)` gives an empty string.

## Risks and rollback

- Risk is low. Nothing calls the helper yet, so a user notices no change.
- The package gives one rounded unit. For example, 90 seconds reads "2 minutes". A later user of the helper must accept that.
- A new package adds supply risk. `ms` 2.1.3 is already installed here through another package.
- A change to package files is never a small ticket.
- No stored data changes.
- Rollback: a plain revert of the commit works. It removes the helper, its tests and both package entries together. Run the install again afterwards.

## Assumptions

- `@types/ms` is only needed to check types, so it goes under `devDependencies`.
- A finite number too large to convert to milliseconds counts as out of range and gives an empty string.

## Open questions

- Should the text be rounded to one unit, so that 90 seconds reads "2 minutes"? **If you approve:** yes, the package's wording is used unchanged.
- Should zero read "0 ms" and half a second "500 ms"? **If you approve:** yes, both are written as the package writes them.
