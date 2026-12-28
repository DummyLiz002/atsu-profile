import { type Auth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { firebaseAuth } from '../firebase/auth'
import { paths } from '../firebase/config'
import { firestore } from '../firebase/firestore'
import type { AuthGateway } from './types'

async function isOwner(email: string): Promise<boolean> {
  if (email === '') return false
  try {
    return (await getDoc(doc(firestore, paths.admins, email))).exists()
  } catch {
    // Offline or refused: treat as not the owner. The security rules decide
    // what can be written either way.
    return false
  }
}

/**
 * Firebase loads its sign-in frame on the first click and opens the Google
 * window after that. On a slow connection the click has expired by then and the
 * browser blocks the window. On phones Firebase already loads the frame early;
 * it has no public call for doing the same on a computer.
 */
interface AuthWithResolver extends Auth {
  _popupRedirectResolver?: { _initialize?: (auth: Auth) => Promise<unknown> } | null
}

async function loadSignInFrame(): Promise<void> {
  const auth: AuthWithResolver = firebaseAuth
  await auth._popupRedirectResolver?._initialize?.(auth)
}

export const firebaseAuthGateway: AuthGateway = {
  subscribe(onChange) {
    let latest: string | null = null

    return onAuthStateChanged(firebaseAuth, async (user) => {
      latest = user?.uid ?? null
      if (user === null) return onChange(null)

      // The owner list and the security rules use lower case.
      const email = user.email?.toLowerCase() ?? ''
      const owner = await isOwner(email)
      // Skip the answer when the account changed while it was being checked.
      if (latest === user.uid) onChange({ email, isOwner: owner })
    })
  },

  async prepareSignIn() {
    try {
      await loadSignInFrame()
    } catch {
      // Firebase gives up after five seconds. What did arrive is cached, so a
      // slow connection usually makes it the second time.
      await loadSignInFrame()
    }
  },

  async signIn() {
    const provider = new GoogleAuthProvider()
    provider.setCustomParameters({ prompt: 'select_account' })
    await signInWithPopup(firebaseAuth, provider)
  },

  signOut: () => signOut(firebaseAuth),
}
