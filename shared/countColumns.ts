// The number of columns in one line of comma-separated text. A comma between double quotes does not separate columns.
export function countColumns(line: string): number {
  if (line === "") return 0
  let columns = 1
  let quoted = false
  for (const character of line) {
    if (character === '"') quoted = !quoted
    else if (character === "," && !quoted) columns++
  }
  return columns
}
