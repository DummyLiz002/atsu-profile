import { AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { UiIcon } from '../../components/icons/Icon'
import { Button } from '../../components/ui/Button'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { PageHeader } from '../../layouts/admin/partials/PageHeader'
import type { LinkItem } from '../../types/link'
import { useLinks } from './hooks/useLinks'
import { LinkDialog } from './partials/LinkDialog'
import { LinksTable } from './partials/LinksTable'
import { TableMessage } from './partials/TableMessage'

/** `null` means the dialog is adding a new link. */
type Editing = LinkItem | null

export function AdminLinksPage() {
  const { links, error } = useLinks()
  const [editing, setEditing] = useState<Editing | undefined>(undefined)
  useDocumentTitle('Link')

  return (
    <>
      <PageHeader
        title="Link"
        action={
          <Button onClick={() => setEditing(null)} disabled={links === null}>
            <UiIcon name="plus" className="-ml-0.5 size-5" />
            Tambah link
          </Button>
        }
      />
      {error !== null && <TableMessage tone="error">{error}</TableMessage>}
      {links !== null && links.length === 0 && <TableMessage>Belum ada link</TableMessage>}
      {links !== null && links.length > 0 && <LinksTable links={links} onEdit={setEditing} />}
      <AnimatePresence>
        {editing !== undefined && (
          <LinkDialog key={editing?.id ?? 'new'} link={editing} links={links ?? []} onClose={() => setEditing(undefined)} />
        )}
      </AnimatePresence>
    </>
  )
}
