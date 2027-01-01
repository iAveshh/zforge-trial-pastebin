// Replaces each classic GitHub token in a text with ghp_***. Other token kinds are not masked.
export function maskTokens(text: string): string {
  // The lookahead ends a match before a following ghp_, so tokens written back to back are both masked.
  return text.replace(/ghp_(?:(?!ghp_)[A-Za-z0-9]){36,}/g, "ghp_***")
}
