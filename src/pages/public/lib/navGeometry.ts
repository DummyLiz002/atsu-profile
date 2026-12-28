import type { NavLayout } from './stageLayout'

export interface Point {
  x: number
  y: number
}

export interface NavGeometry {
  rotates: boolean
  /** Position of an icon, counted in places from the middle of the arc. */
  at(place: number): Point
  previousArrow: Point
  nextArrow: Point
  /** SVG path of the cable the icons hang on. */
  cable: string
}

/** Icons hang on a shallow arc. Few icons stand still, many (or a phone) rotate. */
export function navGeometry(count: number, layout: NavLayout): NavGeometry {
  const rotates = count > layout.maxStill
  const half = (((rotates ? layout.visibleWhenRotating : count) - 1) / 2) * layout.spacing

  const onArc = (dx: number): Point => ({
    x: layout.centerX + dx,
    y: layout.y + layout.drop * (dx / layout.halfWidth) ** 2,
  })

  const isWheelWithArrowsOnCable = layout.visibleWhenRotating === 3
  const arrow = isWheelWithArrowsOnCable ? layout.arrowGap : half + layout.arrowGap
  const end = isWheelWithArrowsOnCable ? arrow : half

  // The arrows of the still version line up with the outer icons.
  const arrowY = onArc(end).y
  const [start, finish] = [onArc(-end), onArc(end)]
  const control = 2 * layout.y - start.y

  return {
    rotates,
    at: (place) => onArc(place * layout.spacing),
    previousArrow: { x: layout.centerX - arrow, y: arrowY },
    nextArrow: { x: layout.centerX + arrow, y: arrowY },
    cable: `M${start.x} ${start.y}Q${layout.centerX} ${control} ${finish.x} ${finish.y}`,
  }
}
