import { describe, expect, it } from 'vitest'
import { limits } from '../../../config/limits'
import { sideDescriptionRoom } from './captionLayout'
import { captionFade, cardGeometry, cardStep } from './cardGeometry'
import { heroBelowIntro, nameSize } from './introText'
import { navGeometry } from './navGeometry'
import { fillRing } from './ring'
import { getStageLayout } from './stageLayout'

const screens: [string, number, number][] = [
  ['HP kecil', 320, 568],
  ['HP pendek', 390, 664],
  ['HP', 390, 844],
  ['HP besar', 430, 932],
  ['tablet kecil', 768, 1024],
  ['tablet', 834, 1194],
  ['tablet besar', 1024, 1366],
  ['tablet rebah', 1024, 768],
  ['laptop kecil', 1280, 720],
  ['laptop', 1366, 768],
  ['desktop', 1440, 900],
  ['layar lebar', 1920, 1080],
  ['ultrawide', 2560, 1080],
]

const circle = 60 / 2

describe.each(screens)('stage on %s (%i x %i)', (_name, width, height) => {
  const layout = getStageLayout(width, height)
  const { active } = layout.cards

  it('fits the screen without scrolling', () => {
    expect(layout.height).toBe(height)
  })

  it('keeps the active card on screen, clear of the icons', () => {
    expect(active.x).toBeGreaterThanOrEqual(0)
    expect(active.x + active.width).toBeLessThanOrEqual(width)
    expect(active.y).toBeGreaterThan(16)
    expect(active.y + active.height).toBeLessThan(layout.nav.y - circle - 8)
  })

  it('shows a part of the card on both sides', () => {
    const { previous, next } = layout.cards
    expect(previous.x + previous.width).toBeGreaterThan(16)
    expect(previous.x + previous.width).toBeLessThan(active.x)
    expect(next.x).toBeLessThan(width - 16)
    expect(next.x).toBeGreaterThan(active.x + active.width)
  })

  it('keeps the title at the same height of the card while it grows', () => {
    const { next, activeText, sideText, buttonHeight } = layout.cards
    const underActive = 12 + 1.3 * activeText.description + 14 + buttonHeight + activeText.padding
    const underSide = 4 + sideDescriptionRoom(layout.cards) + sideText.padding
    const onActive = (1.12 * activeText.title + underActive) / active.height
    const onSide = (1.12 * sideText.title + underSide) / next.height
    expect(Math.abs(onActive - onSide)).toBeLessThan(0.03)
  })

  it.each([2, 3, 5, 8, 9, 10, 25])('keeps the row of %i icons on screen and apart', (count) => {
    const nav = navGeometry(count, layout.nav)
    const shown = nav.rotates ? layout.nav.visibleWhenRotating : count
    const places = Array.from({ length: shown }, (_, index) => nav.at(index - (shown - 1) / 2))
    const xs = [nav.previousArrow, ...places, nav.nextArrow].map((point) => point.x)

    expect(xs[0] - 24).toBeGreaterThanOrEqual(0)
    expect(xs[xs.length - 1] + 24).toBeLessThanOrEqual(width)
    for (let index = 1; index < xs.length; index++) expect(xs[index] - xs[index - 1]).toBeGreaterThanOrEqual(54)
    expect(Math.max(nav.nextArrow.y + 24, ...places.map((point) => point.y + circle))).toBeLessThan(height - 16)
  })

  it('keeps her face visible above the card on phones', () => {
    const longest = { name: 'Muhammad Rizky Ramadhan Putra Nusantara', bio: 'x'.repeat(limits.bio) }
    const hero = heroBelowIntro(layout, longest)
    if (layout.mode === 'mobile') expect(hero.y + hero.height * 0.31).toBeLessThanOrEqual(active.y + 5)
    else expect(hero).toEqual(layout.hero)
  })
})

describe('cardGeometry', () => {
  const { cards } = getStageLayout(1440, 900)

  it('lands exactly on the designed places', () => {
    expect(cardGeometry(0, cards)).toMatchObject({ x: 868, y: 132, width: 372, height: 520, opacity: 1, focus: 1 })
    expect(cardGeometry(-1, cards)).toMatchObject({ x: 624, y: 242, width: 220, height: 300, opacity: 1, focus: 0 })
    expect(cardGeometry(1, cards)).toMatchObject({ x: 1264, y: 242, width: 220, height: 300, opacity: 1, focus: 0 })
  })

  it('moves without jumps', () => {
    for (let offset = -3; offset < 3; offset += 0.01) {
      const [here, there] = [cardGeometry(offset, cards), cardGeometry(offset + 0.01, cards)]
      expect(Math.abs(there.x - here.x)).toBeLessThan(6)
      expect(Math.abs(there.width - here.width)).toBeLessThan(3)
      expect(Math.abs(there.opacity - here.opacity)).toBeLessThan(0.05)
    }
  })

  it('never shows both versions of a description at once', () => {
    expect(captionFade(0)).toEqual({ side: 1, active: 0 })
    expect(captionFade(1)).toEqual({ side: 0, active: 1 })
    for (let focus = 0; focus <= 1; focus += 0.01) {
      const { side, active } = captionFade(focus)
      expect(side * active).toBe(0)
    }
  })

  it('turns one card per step of the finger', () => {
    expect(cardStep(cards)).toBe(320)
  })
})

describe('nameSize', () => {
  const { intro } = getStageLayout(390, 844)

  it('uses the designed size for a short name and shrinks a long one', () => {
    expect(nameSize('Nama Kamu', intro)).toBe(44)
    expect(nameSize('Muhammad Rizky Ramadhan', intro)).toBeLessThan(44)
    expect(nameSize('Satupanjangsekalitanpaspasi', intro) * 0.74 * 27).toBeLessThanOrEqual(intro.width + 0.01)
  })
})

describe('fillRing', () => {
  it('repeats a few links until no card can be seen jumping', () => {
    expect(fillRing([])).toEqual([])
    expect(fillRing(['a'])).toEqual(['a'])
    expect(fillRing(['a', 'b'])).toEqual(['a', 'b', 'a', 'b', 'a', 'b'])
    expect(fillRing(['a', 'b', 'c'])).toHaveLength(6)
    expect(fillRing(['a', 'b', 'c', 'd', 'e'])).toHaveLength(5)
  })
})
