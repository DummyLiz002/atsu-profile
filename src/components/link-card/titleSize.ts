/** Characters of the display face that fit on one line of a card at full size. */
const fittingCharacters = 11

/** Shrinks the title just enough for its longest word to stay on one line. */
export function titleSize(title: string, base: number): number {
  const longestWord = Math.max(1, ...title.split(/\s+/).map((word) => word.length))
  return base * Math.min(1, fittingCharacters / longestWord)
}
