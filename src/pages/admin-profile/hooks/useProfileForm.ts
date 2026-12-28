import { useEffect, useState } from 'react'
import { useAdmin } from '../../../providers/admin/contexts'
import type { Profile } from '../../../types/profile'

type Status = 'idle' | 'saving' | 'saved' | 'failed'

const savedTime = 2500

export function useProfileForm(profile: Profile) {
  const { content } = useAdmin()
  const [draft, setDraft] = useState(profile)
  const [status, setStatus] = useState<Status>('idle')
  const [nameError, setNameError] = useState<string>()

  useEffect(() => {
    if (status !== 'saved') return
    const timer = setTimeout(() => setStatus('idle'), savedTime)
    return () => clearTimeout(timer)
  }, [status])

  return {
    draft,
    status,
    nameError,
    set(key: keyof Profile, value: string) {
      setDraft((current) => ({ ...current, [key]: value }))
      if (key === 'name') setNameError(undefined)
    },
    async save() {
      const name = draft.name.trim()
      if (name === '') {
        setNameError('Isi namanya dulu')
        return
      }
      setStatus('saving')
      try {
        await content.saveProfile({ name, bio: draft.bio.trim() })
        setStatus('saved')
      } catch {
        setStatus('failed')
      }
    },
  }
}
