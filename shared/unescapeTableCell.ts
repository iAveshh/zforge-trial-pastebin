// Turns each backslash-pipe in a Markdown table cell back into a pipe. It is not
// a full reverse of escapeTableCell: that also doubles backslashes already before
// a pipe, and turns line breaks into spaces. Neither is undone here.
export function unescapeTableCell(text: string): string {
  return text.replace(/\\\|/g, "|")
}
