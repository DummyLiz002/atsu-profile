import { connectAuthEmulator, getAuth } from 'firebase/auth'
import { firebaseApp } from './app'
import { emulator, usesEmulator } from './config'

export const firebaseAuth = getAuth(firebaseApp)

if (usesEmulator) connectAuthEmulator(firebaseAuth, emulator.authUrl, { disableWarnings: true })
