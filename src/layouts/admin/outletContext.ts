import { useOutletContext } from 'react-router'
import type { Profile } from '../../types/profile'

export interface AdminOutletContext {
  /** Null until the stored profile has arrived. */
  profile: Profile | null
}

export const useAdminOutlet = () => useOutletContext<AdminOutletContext>()
