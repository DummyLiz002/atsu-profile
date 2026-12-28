import {
  collection,
  connectFirestoreEmulator,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  query,
  where,
} from 'firebase/firestore/lite'
import { firebaseApp } from '../firebase/app'
import { emulator, paths, usesEmulator } from '../firebase/config'
import { byOrder, isLink, parseLink, parseProfile } from './parse'
import type { LoadPublicContent } from './types'

// The lite SDK is a fraction of the size of the full one. Visitors only read
// the page once, so they never download the realtime parts.
const firestore = getFirestore(firebaseApp)

if (usesEmulator) connectFirestoreEmulator(firestore, emulator.host, emulator.firestorePort)

export const loadPublicContent: LoadPublicContent = async () => {
  // Sorting happens here because filtering and sorting in one query would
  // need an extra index in Firestore.
  const visibleLinks = query(collection(firestore, paths.links), where('visible', '==', true))
  const [profile, links] = await Promise.all([getDoc(doc(firestore, paths.profile)), getDocs(visibleLinks)])

  return {
    profile: parseProfile(profile.data()),
    links: links.docs
      .map((entry) => parseLink(entry.id, entry.data()))
      .filter(isLink)
      .sort(byOrder),
  }
}
