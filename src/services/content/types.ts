import type { LinkDraft, LinkItem } from '../../types/link'
import type { Profile } from '../../types/profile'

export interface PublicContent {
  profile: Profile
  links: LinkItem[]
}

export type LoadPublicContent = () => Promise<PublicContent>

export type Unsubscribe = () => void

/** Everything the admin area can do with the stored content. */
export interface AdminContentStore {
  subscribeLinks(onChange: (links: LinkItem[]) => void, onError: (error: Error) => void): Unsubscribe
  createLink(draft: LinkDraft): Promise<void>
  updateLink(id: string, draft: LinkDraft): Promise<void>
  setLinkVisible(id: string, visible: boolean): Promise<void>
  removeLink(id: string): Promise<void>
  /** Stores the order in which the ids are given. */
  reorderLinks(ids: readonly string[]): Promise<void>
  subscribeProfile(onChange: (profile: Profile) => void, onError: (error: Error) => void): Unsubscribe
  saveProfile(profile: Profile): Promise<void>
}
