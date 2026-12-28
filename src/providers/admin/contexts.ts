import { createContext, useContext } from 'react'
import type { AdminServices } from '../../services/adminServices'
import type { AdminSession } from '../../services/auth/types'

/** `undefined` while the sign-in state is still being checked. */
export type SessionState = AdminSession | null | undefined

export interface AdminContextValue extends AdminServices {
  session: SessionState
}

export const AdminContext = createContext<AdminContextValue | null>(null)

export function useAdmin(): AdminContextValue {
  const value = useContext(AdminContext)
  if (value === null) throw new Error('useAdmin must be used inside AdminProvider')
  return value
}
