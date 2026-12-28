import { cardBackgrounds, isCardBackgroundId } from '../../config/cardBackgrounds'
import { isLinkIconId } from '../../config/linkIcons'
import { isSkinId, skins } from '../../config/skins'
import { normalizeUrl } from '../../lib/url'
import type { LinkItem } from '../../types/link'
import type { Profile } from '../../types/profile'

export const defaultProfile: Profile = { name: 'Nama Kamu', bio: '' }

const text = (value: unknown): string => (typeof value === 'string' ? value : '')

/**
 * Stored data can be edited by hand in the Firebase console, so it is checked
 * before the page trusts it. A link without a usable address is dropped.
 */
export function parseLink(id: string, data: Record<string, unknown>): LinkItem | null {
  const url = normalizeUrl(text(data.url))
  if (url === null) return null

  return {
    id,
    url,
    title: text(data.title),
    description: text(data.description),
    icon: isLinkIconId(data.icon) ? data.icon : 'link',
    skin: isSkinId(data.skin) ? data.skin : skins[0].id,
    background: isCardBackgroundId(data.background) ? data.background : cardBackgrounds[0].id,
    visible: data.visible === true,
    order: typeof data.order === 'number' ? data.order : Number.MAX_SAFE_INTEGER,
  }
}

export function parseProfile(data: Record<string, unknown> | undefined): Profile {
  if (data === undefined) return defaultProfile
  return { name: text(data.name) || defaultProfile.name, bio: text(data.bio) }
}

export const byOrder = (a: LinkItem, b: LinkItem): number => a.order - b.order || a.id.localeCompare(b.id)

export const isLink = (link: LinkItem | null): link is LinkItem => link !== null
