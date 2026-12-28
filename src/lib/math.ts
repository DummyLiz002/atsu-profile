export const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value))

export const lerp = (from: number, to: number, amount: number): number => from + (to - from) * amount

/** Always-positive remainder, so -1 wraps to the last item. */
export const modulo = (value: number, length: number): number => ((value % length) + length) % length

/** Shortest signed distance from `position` to `index` on a ring of `length` items. */
export function ringOffset(index: number, position: number, length: number): number {
  return modulo(index - position + length / 2, length) - length / 2
}
