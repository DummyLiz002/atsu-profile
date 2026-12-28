import { useMemo, useState } from 'react'
import { cardBackgrounds } from '../../../config/cardBackgrounds'
import { skins } from '../../../config/skins'
import { leastUsed } from '../../../lib/pick'
import { displayUrl, normalizeUrl } from '../../../lib/url'
import type { LinkDraft, LinkItem } from '../../../types/link'

export type LinkFormErrors = Partial<Record<'title' | 'url', string>>

function initialDraft(link: LinkItem | null, links: readonly LinkItem[]): LinkDraft {
  if (link !== null) {
    const { title, url, description, icon, skin, background } = link
    return { title, url: displayUrl(url), description, icon, skin, background }
  }
  return {
    title: '',
    url: '',
    description: '',
    icon: 'link',
    skin: leastUsed(
      skins.map((skin) => skin.id),
      links.map((other) => other.skin),
    ),
    background: leastUsed(
      cardBackgrounds.map((background) => background.id),
      links.map((other) => other.background),
    ),
  }
}

function validate(draft: LinkDraft): LinkFormErrors {
  const errors: LinkFormErrors = {}
  if (draft.title.trim() === '') errors.title = 'Isi judulnya dulu'
  if (draft.url.trim() === '') errors.url = 'Isi alamat link dulu'
  else if (normalizeUrl(draft.url) === null) errors.url = 'Alamat ini belum benar'
  return errors
}

export function useLinkForm(link: LinkItem | null, links: readonly LinkItem[]) {
  const [initial] = useState(() => initialDraft(link, links))
  const [draft, setDraft] = useState(initial)
  const [wasSubmitted, setSubmitted] = useState(false)

  const errors = useMemo(() => (wasSubmitted ? validate(draft) : {}), [draft, wasSubmitted])
  const isDirty = (Object.keys(initial) as (keyof LinkDraft)[]).some((key) => draft[key] !== initial[key])

  return {
    draft,
    errors,
    isDirty,
    set<K extends keyof LinkDraft>(key: K, value: LinkDraft[K]) {
      setDraft((current) => ({ ...current, [key]: value }))
    },
    /** The cleaned values, or null when something still needs fixing. */
    submit(): LinkDraft | null {
      setSubmitted(true)
      const url = normalizeUrl(draft.url)
      if (url === null || Object.keys(validate(draft)).length > 0) return null
      return { ...draft, url, title: draft.title.trim(), description: draft.description.trim() }
    },
  }
}

export type LinkForm = ReturnType<typeof useLinkForm>
