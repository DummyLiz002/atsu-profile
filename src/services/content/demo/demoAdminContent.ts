import { byOrder } from '../parse'
import type { AdminContentStore } from '../types'
import { type DemoContent, readDemoContent, writeDemoContent } from './demoStorage'

let content = readDemoContent()
const listeners = new Set<(content: DemoContent) => void>()

function update(change: Partial<DemoContent>): void {
  content = { ...content, ...change }
  writeDemoContent(content)
  listeners.forEach((listener) => listener(content))
}

function subscribe(listener: (content: DemoContent) => void) {
  listeners.add(listener)
  listener(content)
  return () => {
    listeners.delete(listener)
  }
}

export const demoAdminContent: AdminContentStore = {
  subscribeLinks: (onChange) => subscribe(({ links }) => onChange(links)),

  async createLink(draft) {
    const order = Math.max(-1, ...content.links.map((link) => link.order)) + 1
    update({ links: [...content.links, { ...draft, id: crypto.randomUUID(), visible: true, order }] })
  },

  async updateLink(id, draft) {
    update({ links: content.links.map((link) => (link.id === id ? { ...link, ...draft } : link)) })
  },

  async setLinkVisible(id, visible) {
    update({ links: content.links.map((link) => (link.id === id ? { ...link, visible } : link)) })
  },

  async removeLink(id) {
    update({ links: content.links.filter((link) => link.id !== id) })
  },

  async reorderLinks(ids) {
    update({ links: content.links.map((link) => ({ ...link, order: ids.indexOf(link.id) })).sort(byOrder) })
  },

  subscribeProfile: (onChange) => subscribe(({ profile }) => onChange(profile)),

  async saveProfile(profile) {
    update({ profile })
  },
}
