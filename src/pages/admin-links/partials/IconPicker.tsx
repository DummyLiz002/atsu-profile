import { AnimatePresence } from 'motion/react'
import { useId, useRef, useState } from 'react'
import { LinkIcon, UiIcon } from '../../../components/icons/Icon'
import type { LinkIconId } from '../../../config/linkIcons'
import { useDismiss } from '../hooks/useDismiss'
import { IconPickerPopover } from './IconPickerPopover'

interface IconPickerProps {
  value: LinkIconId
  onChange: (icon: LinkIconId) => void
}

export function IconPicker({ value, onChange }: IconPickerProps) {
  const [isOpen, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const labelId = useId()

  const close = () => {
    setOpen(false)
    buttonRef.current?.focus()
  }
  useDismiss(wrapperRef, isOpen, () => setOpen(false), close)

  return (
    <div ref={wrapperRef} className="flex flex-col gap-2">
      <span id={labelId} className="self-start text-ink-soft">
        Ikon
      </span>
      <button
        ref={buttonRef}
        type="button"
        aria-labelledby={labelId}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setOpen((open) => !open)}
        className="flex h-11 w-16 items-center justify-center gap-0.5 rounded-sm border border-steel bg-paper-light transition-colors hover:border-ink aria-expanded:border-armor aria-expanded:outline-2 aria-expanded:-outline-offset-1 aria-expanded:outline-armor"
      >
        <LinkIcon name={value} />
        <UiIcon
          name="chevronDown"
          className={`size-5 text-ink-soft transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <IconPickerPopover
            value={value}
            onSelect={(icon) => {
              onChange(icon)
              close()
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
