import { getApps, initializeApp } from 'firebase/app'
import { firebaseOptions } from './config'

export const firebaseApp = getApps()[0] ?? initializeApp(firebaseOptions)
