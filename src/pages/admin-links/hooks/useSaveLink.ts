import { useState } from 'react'
import { useAdmin } from '../../../providers/admin/contexts'
import type { LinkDraft, LinkItem } from '../../../types/link'

export function useSaveLink(link: LinkItem | null, onDone: () => void) {
  const { content } = useAdmin()
  const [pending, setPending] = useState<'save' | 'remove' | null>(null)
  const [error, setError] = useState<string | null>(null)

  const run = async (kind: 'save' | 'remove', action: () => Promise<void>, failure: string) => {
    setPending(kind)
    setError(null)
    try {
      await action()
      onDone()
    } catch {
      setError(failure)
      setPending(null)
    }
  }

  return {
    pending,
    error,
    save: (draft: LinkDraft) =>
      run(
        'save',
        () => (link === null ? content.createLink(draft) : content.updateLink(link.id, draft)),
        'Belum tersimpan. Coba lagi.',
      ),
    remove: () =>
      run('remove', () => (link === null ? Promise.resolve() : content.removeLink(link.id)), 'Belum terhapus. Coba lagi.'),
  }
}
