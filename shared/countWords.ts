// Number of words in a text. A word is a run of characters that are not white space (`\s`).
export function countWords(text: string): number {
  return text.match(/\S+/g)?.length ?? 0
}
