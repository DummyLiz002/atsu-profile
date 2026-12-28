import { animate, type MotionValue, type PanInfo, useMotionValue, useReducedMotion } from 'motion/react'
import { useCallback, useRef, useState } from 'react'
import { clamp, modulo, ringOffset } from '../../../lib/math'

interface CarouselOptions {
  /** Number of cards on the ring. */
  count: number
  /** Pixels between the active card and its neighbour. */
  step: number
  /** Called with -1 or 1 whenever the ring starts to turn. */
  onTurn?: (direction: number) => void
}

export interface Carousel {
  /** Which place of the ring is in the middle. Runs on past the end; wrap before use. */
  position: MotionValue<number>
  activeIndex: number
  moveBy(places: number): void
  /** Turns the shortest way to an item on a ring of `length` items. */
  moveTo(index: number, length: number): void
  panHandlers: {
    onPanStart(): void
    onPan(event: PointerEvent, info: PanInfo): void
    onPanEnd(event: PointerEvent, info: PanInfo): void
  }
  /** True right after a swipe, so its click can be ignored. */
  wasSwiped(): boolean
}

const spring = { type: 'spring', stiffness: 190, damping: 26, mass: 0.9 } as const
const swipeThreshold = 8

export function useCarousel({ count, step, onTurn }: CarouselOptions): Carousel {
  const position = useMotionValue(0)
  const reducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const target = useRef(0)
  const pan = useRef({ from: 0, swiped: false })

  const settle = useCallback(
    (next: number, velocity = 0) => {
      if (count === 0) return
      const direction = Math.sign(next - position.get())
      if (next !== target.current && direction !== 0) onTurn?.(direction)
      target.current = next
      setActiveIndex(modulo(next, count))
      animate(position, next, reducedMotion ? { duration: 0 } : { ...spring, velocity })
    },
    [count, onTurn, position, reducedMotion],
  )

  const moveBy = useCallback((places: number) => settle(target.current + places), [settle])

  const moveTo = useCallback(
    (index: number, length: number) => moveBy(ringOffset(index, modulo(target.current, length), length)),
    [moveBy],
  )

  return {
    position,
    activeIndex,
    moveBy,
    moveTo,
    wasSwiped: () => pan.current.swiped,
    panHandlers: {
      onPanStart() {
        position.stop()
        pan.current = { from: position.get(), swiped: false }
      },
      onPan(_event, info) {
        if (count < 2) return
        if (Math.abs(info.offset.x) > swipeThreshold) pan.current.swiped = true
        position.set(pan.current.from - info.offset.x / step)
      },
      onPanEnd(_event, info) {
        if (count < 2) return
        const velocity = -info.velocity.x / step
        const origin = Math.round(pan.current.from)
        // A flick carries on a little, but never further than two cards.
        const landing = Math.round(position.get() + velocity * 0.18)
        settle(clamp(landing, origin - 2, origin + 2), velocity)
        // The click that belongs to this swipe fires right after it.
        setTimeout(() => {
          pan.current.swiped = false
        }, 0)
      },
    },
  }
}
