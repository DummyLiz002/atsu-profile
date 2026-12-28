import type { LinkItem } from '../../../types/link'
import type { Profile } from '../../../types/profile'
import { byOrder, isLink, parseLink, parseProfile } from '../parse'
import { createSampleLinks, sampleProfile } from './sampleContent'

/** Sample content kept in this browser, used while Firebase is not set up yet. */
export interface DemoContent {
  links: LinkItem[]
  profile: Profile
}

const storageKey = 'link-page:demo'

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null

export function readDemoContent(): DemoContent {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (isRecord(stored) && Array.isArray(stored.links)) {
      return {
        links: stored.links
          .filter(isRecord)
          .map((link) => parseLink(String(link.id), link))
          .filter(isLink)
          .sort(byOrder),
        profile: parseProfile(isRecord(stored.profile) ? stored.profile : undefined),
      }
    }
  } catch {
    // Unreadable storage: start again from the samples.
  }
  return { links: createSampleLinks(), profile: sampleProfile }
}

export function writeDemoContent(content: DemoContent): void {
  localStorage.setItem(storageKey, JSON.stringify(content))
}
