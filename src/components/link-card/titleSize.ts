/** Width of an average capital of the display face, with some air, in em. */
const letterWidth = 0.7

/** Room for the title on the narrowest card of the desktop design, in em. */
const defaultWidth = 6.6

/** Shrinks the title just enough for its longest word to stay on one line of `width` em. */
export function titleSize(title: string, base: number, width = defaultWidth): number {
  const longestWord = Math.max(1, ...title.split(/\s+/).map((word) => word.length))
  return base * Math.min(1, width / (longestWord * letterWidth))
}
