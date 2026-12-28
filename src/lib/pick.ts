/** Picks the option used least so far, so new cards look different from the others. */
export function leastUsed<T extends string>(options: readonly T[], used: readonly T[]): T {
  const count = (option: T) => used.filter((value) => value === option).length
  return options.reduce((best, option) => (count(option) < count(best) ? option : best))
}
