import { motion, type TargetAndTransition } from 'motion/react'
import { type ReactNode, useEffect, useId, useRef } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { UiIcon } from '../icons/Icon'

interface ModalProps {
  title: string
  onClose: () => void
  /** Turn off while there is unsaved work, so a stray click does not lose it. */
  closesOnOutsideClick?: boolean
  children: ReactNode
}

const settle = [0.22, 1, 0.36, 1] as const
const belowScreen: TargetAndTransition = { y: '100%' }
const slightlyLower: TargetAndTransition = { opacity: 0, y: 20, scale: 0.97 }

/**
 * A window in the middle on large screens, a sheet from below on phones.
 * The native dialog keeps keyboard focus inside and closes with Escape.
 * Render it inside AnimatePresence so it can also animate out.
 */
export function Modal({ title, onClose, closesOnOutsideClick = true, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const isWide = useMediaQuery('(min-width: 43.75rem)')
  const away = isWide ? slightlyLower : belowScreen

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog === null || dialog.open) return
    dialog.showModal()
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = overflow
      dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-0 flex size-full max-h-none max-w-none items-end justify-center overflow-hidden bg-transparent text-ink backdrop:bg-transparent tablet:items-center tablet:p-6"
    >
      <motion.div
        className="absolute inset-0 bg-ink/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={closesOnOutsideClick ? onClose : undefined}
      />
      <motion.div
        className="relative flex max-h-[calc(100%-1rem)] w-full flex-col rounded-t-xl bg-paper-light tablet:max-h-full tablet:max-w-210 tablet:rounded-xl"
        initial={away}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ ...away, transition: { duration: 0.2, ease: 'easeIn' } }}
        transition={{ duration: 0.38, ease: settle }}
      >
        <header className="flex shrink-0 items-center justify-between px-4 pt-2 tablet:px-6 tablet:pt-4">
          <h2 id={titleId} className="text-xl font-bold">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="-mr-2.5 grid size-11 place-items-center rounded-sm transition-colors hover:bg-header"
          >
            <UiIcon name="close" />
          </button>
        </header>
        {children}
      </motion.div>
    </dialog>
  )
}
