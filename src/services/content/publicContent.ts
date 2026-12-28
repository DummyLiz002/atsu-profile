import { isFirebaseConfigured } from '../firebase/config'
import type { PublicContent } from './types'

export async function loadPublicContent(): Promise<PublicContent> {
  const source = isFirebaseConfigured
    ? await import('./firestorePublicContent')
    : await import('./demo/demoPublicContent')
  return source.loadPublicContent()
}
