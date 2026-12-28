import { type FormEvent, useRef } from 'react'
import { Modal } from '../../../components/ui/Modal'
import type { LinkItem } from '../../../types/link'
import { useLinkForm } from '../hooks/useLinkForm'
import { useSaveLink } from '../hooks/useSaveLink'
import { LinkDialogFooter } from './LinkDialogFooter'
import { LinkFormFields } from './LinkFormFields'

interface LinkDialogProps {
  /** The link to change, or null to add one. */
  link: LinkItem | null
  links: readonly LinkItem[]
  onClose: () => void
}

export function LinkDialog({ link, links, onClose }: LinkDialogProps) {
  const form = useLinkForm(link, links)
  const { save, remove, pending, error } = useSaveLink(link, onClose)

  const formRef = useRef<HTMLFormElement>(null)

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const draft = form.submit()
    if (draft !== null) {
      void save(draft)
      return
    }
    // The error marks appear with the next render; then go to the first one.
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
  }

  return (
    <Modal title={link === null ? 'Tambah link' : 'Ubah link'} onClose={onClose} closesOnOutsideClick={!form.isDirty}>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="flex min-h-0 flex-col">
        <div className="min-h-0 overflow-y-auto overscroll-contain px-4 pt-3 pb-3 tablet:px-6 tablet:pt-4 tablet:pb-4">
          <LinkFormFields form={form} />
        </div>
        {error !== null && (
          <p role="alert" className="px-4 pb-3 text-danger tablet:px-6">
            {error}
          </p>
        )}
        <LinkDialogFooter isNew={link === null} pending={pending} onRemove={() => void remove()} />
      </form>
    </Modal>
  )
}
