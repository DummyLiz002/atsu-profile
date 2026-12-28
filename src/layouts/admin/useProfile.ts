import { useEffect, useState } from 'react'
import { useAdmin } from '../../providers/admin/contexts'
import type { Profile } from '../../types/profile'

export function useProfile(): Profile | null {
  const { content } = useAdmin()
  const [profile, setProfile] = useState<Profile | null>(null)

  useEffect(() => content.subscribeProfile(setProfile, (error) => console.error('Profil gagal dimuat', error)), [content])

  return profile
}
