import type { AdminSession, AuthGateway } from './types'

const demoSession: AdminSession = { email: 'contoh@gmail.com', isOwner: true }

let session: AdminSession | null = demoSession
const listeners = new Set<(session: AdminSession | null) => void>()

function change(next: AdminSession | null): void {
  session = next
  listeners.forEach((listener) => listener(session))
}

export const demoAuthGateway: AuthGateway = {
  subscribe(onChange) {
    listeners.add(onChange)
    onChange(session)
    return () => {
      listeners.delete(onChange)
    }
  },
  prepareSignIn: async () => {},
  signIn: async () => change(demoSession),
  signOut: async () => change(null),
}
