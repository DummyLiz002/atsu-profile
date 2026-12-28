import type { LoadPublicContent } from '../types'
import { readDemoContent } from './demoStorage'

export const loadPublicContent: LoadPublicContent = async () => {
  const { links, profile } = readDemoContent()
  return { profile, links: links.filter((link) => link.visible) }
}
