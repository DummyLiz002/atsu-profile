import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore'
import { firebaseApp } from './app'
import { emulator, usesEmulator } from './config'

/** Full Firestore with realtime updates. Only the admin area loads this. */
export const firestore = getFirestore(firebaseApp)

if (usesEmulator) connectFirestoreEmulator(firestore, emulator.host, emulator.firestorePort)
