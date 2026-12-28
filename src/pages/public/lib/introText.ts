import type { Profile } from '../../../types/profile'
import type { Box, IntroLayout, StageLayout } from './stageLayout'

/** Average width of a character compared to its size. */
const nameCharacter = 0.74
const bioCharacter = 0.45

export const bioLineHeight = 1.4

/** Where the chin of the character is, as a part of the picture height. */
const chin = 0.31

/** Largest size at which every word fits the column and the name keeps to its lines. */
export function nameSize(name: string, layout: IntroLayout): number {
  const longestWord = Math.max(1, ...name.split(/\s+/).map((word) => word.length))
  const forWord = layout.width / (longestWord * nameCharacter)
  const forLines = name.length <= longestWord ? forWord : (layout.width * layout.nameLines * 0.85) / (name.length * nameCharacter)
  return Math.min(layout.nameSize, forWord, forLines)
}

/**
 * On phones the character stands right below the text. A longer name or bio
 * pushes her down, but never so far that the card would cover her face.
 */
export function heroBelowIntro({ hero, intro, cards, mode }: StageLayout, profile: Profile | null): Box {
  if (mode !== 'mobile' || profile === null) return hero

  const size = nameSize(profile.name, intro)
  const nameLines = Math.ceil((profile.name.length * nameCharacter * size) / intro.width)
  const bioLines = (profile.bio.length * bioCharacter * intro.bioSize) / intro.bioWidth
  // A short last line ends before her sword, so it does not count.
  const occupiedLines = bioLines % 1 < 0.35 ? Math.floor(bioLines) : Math.ceil(bioLines)
  const textBottom = intro.y + nameLines * size + intro.gap + occupiedLines * intro.bioSize * bioLineHeight

  const lowest = cards.active.y - hero.height * chin
  return { ...hero, y: Math.max(hero.y, Math.min(textBottom, lowest)) }
}
