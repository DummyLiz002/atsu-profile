import { clamp, lerp } from '../../../lib/math'
import type { Box, CardsLayout } from './stageLayout'

export interface CardGeometry extends Box {
  opacity: number
  zIndex: number
  titleScale: number
  padding: number
  shade: number
  /** 1 on the active card, 0 on the side cards. */
  focus: number
}

const mixBox = (from: Box, to: Box, amount: number): Box => ({
  x: lerp(from.x, to.x, amount),
  y: lerp(from.y, to.y, amount),
  width: lerp(from.width, to.width, amount),
  height: lerp(from.height, to.height, amount),
})

/**
 * Where a card sits when it is `offset` places away from the middle.
 * Everything is continuous, so a card can stop anywhere under a finger.
 * `spread` runs from 0 (all cards stacked) to 1 (in place) for the opening.
 */
export function cardGeometry(offset: number, layout: CardsLayout, spread = 1): CardGeometry {
  const distance = Math.abs(offset)
  const toSide = Math.min(1, distance)
  const beyond = Math.max(0, distance - 1)
  const isPrevious = offset < 0
  const side = isPrevious ? layout.previous : layout.next

  const box = mixBox(layout.active, side, toSide)
  const fades = isPrevious && layout.fadesPrevious
  box.x += Math.sign(offset) * beyond * (side.width + layout.gap) * (fades ? 0.4 : 1)

  if (spread < 1) {
    const { active } = layout
    box.x = lerp(active.x + (active.width - box.width) / 2, box.x, spread)
    box.y = lerp(active.y + (active.height - box.height) / 2, box.y, spread)
  }

  return {
    ...box,
    opacity: fades ? 1 - clamp(beyond / 0.6, 0, 1) : 1 - clamp((distance - 2) / 0.4, 0, 1),
    zIndex: 10 - Math.round(distance * 2),
    titleScale: lerp(1, layout.sideText.title / layout.activeText.title, toSide),
    padding: lerp(layout.activeText.padding, layout.sideText.padding, toSide),
    shade: lerp(layout.activeText.shade, layout.sideText.shade, toSide),
    focus: 1 - toSide,
  }
}

/**
 * How visible the two versions of a card's description are. They never show
 * together: the side version is gone before the active one, with its button,
 * comes in on a card that is wide enough for it.
 */
export const captionFade = (focus: number) => ({
  side: clamp(1 - focus / 0.35, 0, 1),
  active: clamp((focus - 0.65) / 0.35, 0, 1),
})

/** Distance a finger travels to move exactly one card. */
export const cardStep = ({ active, next }: CardsLayout): number =>
  next.x + next.width / 2 - (active.x + active.width / 2)
