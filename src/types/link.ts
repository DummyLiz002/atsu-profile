import type { CardBackgroundId } from '../config/cardBackgrounds'
import type { LinkIconId } from '../config/linkIcons'
import type { SkinId } from '../config/skins'

/** What the owner fills in when adding or editing a link. */
export interface LinkDraft {
  title: string
  url: string
  description: string
  icon: LinkIconId
  skin: SkinId
  background: CardBackgroundId
}

export interface LinkItem extends LinkDraft {
  id: string
  visible: boolean
  order: number
}
