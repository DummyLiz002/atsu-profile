import { useEffect, useState } from 'react'
import { useAdmin } from '../../../providers/admin/contexts'
import type { LinkItem } from '../../../types/link'

export function useLinks() {
  const { content } = useAdmin()
  const [links, setLinks] = useState<LinkItem[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(
    () =>
      content.subscribeLinks(
        (next) => {
          setLinks(next)
          setError(null)
        },
        () => setError('Link belum bisa dimuat. Muat ulang halaman ini.'),
      ),
    [content],
  )

  return { links, error }
}
