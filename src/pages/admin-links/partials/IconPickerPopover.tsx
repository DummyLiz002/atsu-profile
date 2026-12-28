import { motion } from 'motion/react'
import { useState } from 'react'
import { LinkIcon, UiIcon } from '../../../components/icons/Icon'
import { inputStyles } from '../../../components/ui/fieldStyles'
import { type LinkIconId, linkIcons } from '../../../config/linkIcons'

interface IconPickerPopoverProps {
  value: LinkIconId
  onSelect: (icon: LinkIconId) => void
}

export function IconPickerPopover({ value, onSelect }: IconPickerPopoverProps) {
  const [search, setSearch] = useState('')
  const words = search.trim().toLowerCase()
  const found = linkIcons.filter(({ label, keywords }) => `${label} ${keywords}`.toLowerCase().includes(words))

  return (
    <motion.div
      role="dialog"
      aria-label="Pilih ikon"
      initial={{ opacity: 0, scale: 0.96, y: -6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.12 } }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-19.25 -left-29.5 z-10 h-71.5 w-[calc(100%+7.375rem)] origin-top-left rounded-lg border border-rule bg-paper-light p-3 shadow-popover tablet:left-0 tablet:w-89.5"
    >
      <div className="relative">
        <UiIcon name="search" className="pointer-events-none absolute top-2.5 left-2.5 size-6 text-ink-soft" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Cari ikon"
          aria-label="Cari ikon"
          autoFocus
          onKeyDown={(event) => {
            // Enter picks the first match instead of sending the form around it.
            if (event.key !== 'Enter') return
            event.preventDefault()
            if (words !== '' && found.length > 0) onSelect(found[0].id)
          }}
          className={`${inputStyles} h-11 pl-10! [&::-webkit-search-cancel-button]:hidden`}
        />
      </div>
      <div className="mt-2.5 grid grid-cols-8 justify-items-center gap-y-1">
        {found.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            title={label}
            aria-label={label}
            aria-pressed={id === value}
            onClick={() => onSelect(id)}
            className="grid size-9.5 place-items-center rounded-md transition-colors hover:bg-header aria-pressed:outline-2 aria-pressed:-outline-offset-2 aria-pressed:outline-armor"
          >
            <LinkIcon name={id} />
          </button>
        ))}
      </div>
      {found.length === 0 && <p className="mt-8 text-center text-ink-soft">Tidak ada ikon yang cocok</p>}
    </motion.div>
  )
}
