// Puts a zero width space after each @ that is directly followed by a letter or a digit, so the name after it
// no longer reads as a mention. HTML comments stay as they are.
export function hideMentions(text: string): string {
  // A comment is matched first and returned unchanged. <!--> and <!---> are complete comments.
  return text.replace(/<!--(?:-?>|[\s\S]*?--!?>)|@(?=[\p{L}\p{N}])/gu, (match) => (match === "@" ? "@\u200B" : match))
}
