import type { AuthGateway } from './auth/types'
import type { AdminContentStore } from './content/types'
import { isFirebaseConfigured } from './firebase/config'

export interface AdminServices {
  auth: AuthGateway
  content: AdminContentStore
}

export async function loadAdminServices(): Promise<AdminServices> {
  if (isFirebaseConfigured) {
    const [{ firebaseAuthGateway }, { firestoreAdminContent }] = await Promise.all([
      import('./auth/firebaseAuthGateway'),
      import('./content/firestoreAdminContent'),
    ])
    return { auth: firebaseAuthGateway, content: firestoreAdminContent }
  }

  const [{ demoAuthGateway }, { demoAdminContent }] = await Promise.all([
    import('./auth/demoAuthGateway'),
    import('./content/demo/demoAdminContent'),
  ])
  return { auth: demoAuthGateway, content: demoAdminContent }
}
