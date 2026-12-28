import type { FirebaseOptions } from 'firebase/app'

const env = import.meta.env

export const firebaseOptions: FirebaseOptions = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  appId: env.VITE_FIREBASE_APP_ID,
}

export const isFirebaseConfigured = Boolean(firebaseOptions.apiKey && firebaseOptions.projectId)

export const usesEmulator = env.VITE_FIREBASE_EMULATOR === 'true'

export const emulator = {
  host: '127.0.0.1',
  firestorePort: 8080,
  authUrl: 'http://127.0.0.1:9099',
} as const

export const paths = {
  links: 'links',
  profile: 'profile/main',
  admins: 'admins',
} as const
