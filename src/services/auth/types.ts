import type { Unsubscribe } from '../content/types'

export interface AdminSession {
  email: string
  /** True only for addresses listed in the `admins` collection. */
  isOwner: boolean
}

export interface AuthGateway {
  subscribe(onChange: (session: AdminSession | null) => void): Unsubscribe
  signIn(): Promise<void>
  signOut(): Promise<void>
}
