import { useEffect, useState } from 'react'
import { UiIcon } from '../../../components/icons/Icon'
import { Button } from '../../../components/ui/Button'

interface LinkDialogFooterProps {
  isNew: boolean
  pending: 'save' | 'remove' | null
  onRemove: () => void
}

const confirmTime = 4000

export function LinkDialogFooter({ isNew, pending, onRemove }: LinkDialogFooterProps) {
  // Deleting cannot be undone, so the button asks once more before it does.
  const [isConfirming, setConfirming] = useState(false)

  useEffect(() => {
    if (!isConfirming) return
    const timer = setTimeout(() => setConfirming(false), confirmTime)
    return () => clearTimeout(timer)
  }, [isConfirming])

  return (
    <footer className="flex shrink-0 gap-3 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] tablet:justify-between tablet:px-6 tablet:pb-6">
      {!isNew && (
        <Button
          variant="danger"
          disabled={pending !== null}
          onClick={() => (isConfirming ? onRemove() : setConfirming(true))}
        >
          <UiIcon name="trash" className="-ml-0.5 size-5" />
          <span aria-live="polite">{isConfirming ? 'Yakin hapus?' : 'Hapus'}</span>
        </Button>
      )}
      <Button type="submit" disabled={pending !== null} className="flex-1 tablet:ml-auto tablet:flex-none">
        {pending === 'save' ? 'Menyimpan' : isNew ? 'Tambah link' : 'Simpan'}
      </Button>
    </footer>
  )
}
