import type { Unsubscribe } from '../content/types'

export interface AdminSession {
  email: string
  /** True only for addresses listed in the `admins` collection. */
  isOwner: boolean
}

export interface AuthGateway {
  subscribe(onChange: (session: AdminSession | null) => void): Unsubscribe
  /**
   * Loads what the Google window needs. Browsers only allow a pop-up within a
   * few seconds of a click, so this has to be done before `signIn` is called.
   */
  prepareSignIn(): Promise<void>
  signIn(): Promise<void>
  signOut(): Promise<void>
}
