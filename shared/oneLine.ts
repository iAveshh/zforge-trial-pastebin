// Puts a text on one line. Only space, tab, CR and LF count as blank, so trim()
// and \s are not used: both would also match the no-break space.
export function oneLine(text: string): string {
  // After the first step at most one space is left at each end.
  return text.replace(/[ \t\r\n]+/g, " ").replace(/^ | $/g, "")
}
