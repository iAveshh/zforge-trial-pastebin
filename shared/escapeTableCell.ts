// Makes text safe inside one Markdown table cell. It protects the table's shape
// only: it is not an HTML sanitiser. Each line break (CRLF, CR or LF) becomes one
// space. Each pipe is escaped, and backslashes directly before it are doubled so
// they cannot cancel the escape. The lookbehind starts a match only at the head of
// a run of backslashes, which keeps a very long run fast.
export function escapeTableCell(text: string): string {
  return text
    .replace(/\r\n|\r|\n/g, " ")
    .replace(/(?<!\\)(\\*)\|/g, (_match, backslashes: string) => `${backslashes}${backslashes}\\|`)
}
