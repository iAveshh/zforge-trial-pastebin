// Replaces each classic GitHub token in a text with ghp_***. Other token kinds are not masked.
export function maskTokens(text: string): string {
  // The first pattern ends a match before a following ghp_, so tokens written back to back are both masked.
  // The second is for a token that itself ends in ghp before an underscore: only a full token ends it early.
  return text.replace(/ghp_(?:(?!ghp_)[A-Za-z0-9]){36,}|ghp_(?:(?!ghp_[A-Za-z0-9]{36})[A-Za-z0-9]){36,}/g, "ghp_***")
}
