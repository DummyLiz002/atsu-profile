import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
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

  async signIn() {
    const provider = new GoogleAuthProvider()
    provider.setCustomParameters({ prompt: 'select_account' })
    await signInWithPopup(firebaseAuth, provider)
  },

  signOut: () => signOut(firebaseAuth),
}
