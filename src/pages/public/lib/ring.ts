/** Cards needed so that none is ever seen jumping from one side to the other. */
const minimumOnRing = 5

/**
 * The carousel is a closed ring. With only a few links the ring is filled by
 * repeating them, so there is always a card on both sides.
 */
export function fillRing<T>(items: readonly T[]): T[] {
  if (items.length < 2) return [...items]
  const rounds = Math.ceil(minimumOnRing / items.length)
  return Array.from({ length: rounds }, () => items).flat()
}
