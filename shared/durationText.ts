import ms from "ms"

// A number of seconds in words, such as "2 hours". Empty for a negative or not finite number.
export function durationText(seconds: number): string {
  // The package counts in milliseconds and throws on a number that is not finite.
  const milliseconds = seconds * 1000
  if (seconds < 0 || !Number.isFinite(milliseconds)) return ""
  return ms(milliseconds, { long: true })
}
