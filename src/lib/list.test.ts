import { describe, expect, it } from 'vitest'
import { modulo, ringOffset } from './math'
import { moveItem } from './move'
import { leastUsed } from './pick'

describe('moveItem', () => {
  it('moves in both directions', () => {
    expect(moveItem(['a', 'b', 'c', 'd'], 0, 2)).toEqual(['b', 'c', 'a', 'd'])
    expect(moveItem(['a', 'b', 'c', 'd'], 3, 1)).toEqual(['a', 'd', 'b', 'c'])
  })

  it('leaves the list alone when a place does not exist', () => {
    expect(moveItem(['a', 'b'], 0, 5)).toEqual(['a', 'b'])
    expect(moveItem(['a', 'b'], -1, 0)).toEqual(['a', 'b'])
  })
})

describe('leastUsed', () => {
  it('prefers an unused option, then the rarest one', () => {
    expect(leastUsed(['x', 'y', 'z'], ['x', 'y'])).toBe('z')
    expect(leastUsed(['x', 'y'], ['x', 'x', 'y'])).toBe('y')
    expect(leastUsed(['x', 'y'], [])).toBe('x')
  })
})

describe('ringOffset', () => {
  it('takes the short way around', () => {
    expect(ringOffset(0, 7, 8)).toBe(1)
    expect(ringOffset(7, 0, 8)).toBe(-1)
    expect(ringOffset(3, 3, 8)).toBe(0)
  })

  it('works for positions that ran on past the end', () => {
    expect(ringOffset(1, 25, 8)).toBe(0)
    expect(ringOffset(1, -7, 8)).toBe(0)
    expect(modulo(-1, 8)).toBe(7)
  })
})
