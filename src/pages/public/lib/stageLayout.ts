import { clamp } from '../../../lib/math'

export type StageMode = 'desktop' | 'tablet' | 'mobile'

export interface Box {
  x: number
  y: number
  width: number
  height: number
}

export interface CardText {
  title: number
  description: number
  padding: number
  /** Height of the pale fade behind the text. */
  shade: number
}

export interface CardsLayout {
  active: Box
  previous: Box
  next: Box
  gap: number
  activeText: CardText
  sideText: CardText
  buttonHeight: number
  /** On desktop the character stands on the left, so older cards fade there. */
  fadesPrevious: boolean
}

export interface NavLayout {
  centerX: number
  /** Height of the highest point of the arc. */
  y: number
  spacing: number
  /** The arc sinks by `drop` at `halfWidth` from the middle, however many icons there are. */
  drop: number
  halfWidth: number
  arrowGap: number
  /** With more icons than this the row rotates instead of standing still. */
  maxStill: number
  visibleWhenRotating: number
}

export interface IntroLayout {
  x: number
  y: number
  /** Whether `y` is the top or the middle of the text. */
  anchor: 'top' | 'middle'
  width: number
  bioWidth: number
  gap: number
  nameSize: number
  /** Long names shrink rather than take more lines than this. */
  nameLines: number
  bioSize: number
}

export interface StageLayout {
  mode: StageMode
  unit: number
  width: number
  height: number
  intro: IntroLayout
  hero: Box
  cards: CardsLayout
  nav: NavLayout
}

/** The artboard sizes in the design file. One `unit` is one pixel of these. */
const artboards = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 834, height: 1194 },
  mobile: { width: 390, height: 844 },
} as const

export function getStageMode(width: number, height: number): StageMode {
  if (width < 700) return 'mobile'
  return width / height < 1.15 ? 'tablet' : 'desktop'
}

const place = (x: number, y: number, width: number, height: number, unit: number, left: number, top: number): Box => ({
  x: left + x * unit,
  y: top + y * unit,
  width: width * unit,
  height: height * unit,
})

const cardText = (unit: number) => ({
  activeText: {
    title: Math.max(24, 38 * unit),
    description: Math.max(15, 16 * unit),
    padding: Math.max(20, 28 * unit),
    shade: 343 * unit,
  },
  sideText: {
    title: Math.max(19, 26 * unit),
    description: Math.max(15, 16 * unit),
    padding: Math.max(16, 24 * unit),
    shade: 246 * unit,
  },
  buttonHeight: Math.max(44, 48 * unit),
})

function desktopLayout(width: number, viewportHeight: number): StageLayout {
  const { width: w, height: h } = artboards.desktop
  const fitted = Math.min(width / w, viewportHeight / h)
  // Very low windows scroll a little instead of shrinking the text away.
  const unit = Math.max(fitted, Math.min(width / w, 0.6))
  const height = Math.max(viewportHeight, h * unit)
  const left = (width - w * unit) / 2
  const top = (height - h * unit) / 2
  const at = (x: number, y: number, bw: number, bh: number) => place(x, y, bw, bh, unit, left, top)

  return {
    mode: 'desktop',
    unit,
    width,
    height,
    intro: {
      x: left + 64 * unit,
      y: top + 341 * unit,
      anchor: 'middle',
      nameLines: 4,
      width: 312 * unit,
      bioWidth: 312 * unit,
      gap: 32 * unit,
      nameSize: 76 * unit,
      bioSize: Math.max(16, 21 * unit),
    },
    hero: at(-154, 58, 1240, 698),
    cards: {
      active: at(868, 132, 372, 520),
      previous: at(624, 242, 220, 300),
      next: at(1264, 242, 220, 300),
      gap: 24 * unit,
      fadesPrevious: true,
      ...cardText(unit),
    },
    nav: {
      centerX: left + 900 * unit,
      y: top + 759 * unit,
      spacing: Math.max(60, 89.5 * unit),
      drop: 14,
      halfWidth: 313 * unit,
      arrowGap: Math.max(60, 78 * unit),
      maxStill: 9,
      visibleWhenRotating: 7,
    },
  }
}

function tabletLayout(width: number, viewportHeight: number): StageLayout {
  const { width: w, height: h } = artboards.tablet
  const unit = Math.max(Math.min(width / w, viewportHeight / h), 0.62)
  const height = Math.max(viewportHeight, h * unit)
  const left = (width - w * unit) / 2
  const spare = height - h * unit
  const cardTop = spare * 0.6

  return {
    mode: 'tablet',
    unit,
    width,
    height,
    intro: {
      x: 40 * Math.max(1, unit),
      y: 56 * unit,
      anchor: 'top',
      nameLines: 2,
      width: Math.min(width - 80, 640 * unit),
      bioWidth: Math.min(width - 80, 480 * unit),
      gap: 16 * unit,
      nameSize: 76 * unit,
      bioSize: Math.max(17, 21 * unit),
    },
    hero: place(-150, 168, 1300, 732, unit, left, spare * 0.4),
    cards: {
      active: place(231, 532, 372, 520, unit, left, cardTop),
      previous: place(-33, 628, 240, 328, unit, left, cardTop),
      next: place(627, 628, 240, 328, unit, left, cardTop),
      gap: 24 * unit,
      fadesPrevious: false,
      ...cardText(unit),
    },
    nav: {
      centerX: width / 2,
      y: height - 86 * unit,
      spacing: Math.max(56, 75.75 * unit),
      drop: 14,
      halfWidth: 265 * unit,
      arrowGap: Math.max(56, 66 * unit),
      maxStill: 9,
      visibleWhenRotating: 7,
    },
  }
}

function mobileLayout(width: number, viewportHeight: number): StageLayout {
  const { width: w, height: h } = artboards.mobile
  const unit = clamp(Math.min(width / w, viewportHeight / h), 0.67, 1.3)
  const height = Math.max(viewportHeight, h * unit)
  const spare = height - h * unit
  const center = width / 2
  const margin = clamp((24 * width) / w, 20, 40)

  // Built up from the bottom, so the icons always keep clear of the card.
  const navY = height - Math.max(62, 76 * unit)
  const cardHeight = 388 * unit
  const cardBottom = Math.min(navY - 30 - Math.max(16, 22 * unit), 716 * unit + spare * 0.6)
  const active: Box = { x: center - 148 * unit, y: cardBottom - cardHeight, width: 296 * unit, height: cardHeight }
  const side = { y: active.y + 30 * unit, width: 240 * unit, height: 328 * unit }
  const gap = 12 * unit
  const arrow = Math.min(155, width / 2 - 34)

  return {
    mode: 'mobile',
    unit,
    width,
    height,
    intro: {
      x: margin,
      y: Math.max(28, 40 * unit),
      anchor: 'top',
      nameLines: 2,
      width: width - margin * 2,
      bioWidth: width - margin * 2,
      gap: 14 * unit,
      nameSize: 44 * unit,
      bioSize: Math.max(16, 18 * unit),
    },
    hero: { x: center - 457 * unit, y: 152 * unit + spare * 0.4, width: 845 * unit, height: 476 * unit },
    cards: {
      active,
      previous: { x: active.x - gap - side.width, ...side },
      next: { x: active.x + active.width + gap, ...side },
      gap,
      fadesPrevious: false,
      ...cardText(unit),
    },
    nav: {
      centerX: center,
      y: navY,
      spacing: Math.min(84, arrow / 1.85),
      drop: 12,
      halfWidth: 168,
      arrowGap: arrow,
      maxStill: 1,
      visibleWhenRotating: 3,
    },
  }
}

export function getStageLayout(width: number, height: number): StageLayout {
  switch (getStageMode(width, height)) {
    case 'desktop':
      return desktopLayout(width, height)
    case 'tablet':
      return tabletLayout(width, height)
    case 'mobile':
      return mobileLayout(width, height)
  }
}
