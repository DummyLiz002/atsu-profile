import type { CardsLayout } from './stageLayout'

export const captionSpacing = {
  titleLineHeight: 1.12,
  descriptionLineHeight: 1.3,
  /** Between title and description, on a side card and on the active card. */
  sideGap: 4,
  activeGap: 12,
  buttonGap: 14,
} as const

/** Side cards keep room for two lines, so their titles line up. */
const sideLines = 2

/**
 * Room kept under the title of a side card. It is chosen so that the title
 * sits at the same share of the card's height as on the active card: the text
 * then stays put while the card grows, instead of being pushed up by the button.
 */
export function sideDescriptionRoom({ active, next, activeText, sideText, buttonHeight }: CardsLayout): number {
  const { titleLineHeight, descriptionLineHeight, sideGap, activeGap, buttonGap } = captionSpacing
  const underActiveTitle =
    activeGap + descriptionLineHeight * activeText.description + buttonGap + buttonHeight + activeText.padding
  const titleShare = (titleLineHeight * activeText.title + underActiveTitle) / active.height
  const sameShare = titleShare * next.height - titleLineHeight * sideText.title - sideGap - sideText.padding

  return Math.max(sideLines * descriptionLineHeight * sideText.description, sameShare)
}
