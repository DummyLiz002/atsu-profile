import { motion, useDragControls } from 'motion/react'
import { LinkIcon, UiIcon } from '../../../components/icons/Icon'
import { Switch } from '../../../components/ui/Switch'
import { displayUrl } from '../../../lib/url'
import { useAdmin } from '../../../providers/admin/contexts'
import type { LinkItem } from '../../../types/link'

interface LinkRowProps {
  link: LinkItem
  onEdit: () => void
  onDragStart: () => void
  onDrag: (clientY: number) => void
  onDragEnd: () => void
  /** Moves the row from the keyboard: -1 up, 1 down. */
  onMove: (places: number) => void
}

export function LinkRow({ link, onEdit, onDragStart, onDrag, onDragEnd, onMove }: LinkRowProps) {
  const { content } = useAdmin()
  const controls = useDragControls()
  const tone = link.visible ? 'text-ink' : 'text-ink-soft'

  return (
    <motion.tr
      layout="position"
      drag="y"
      dragSnapToOrigin
      dragMomentum={false}
      dragListener={false}
      dragControls={controls}
      onDragStart={onDragStart}
      onDrag={(event) => {
        if ('clientY' in event) onDrag(event.clientY)
      }}
      onDragEnd={onDragEnd}
      transition={{ type: 'spring', stiffness: 520, damping: 42 }}
      whileDrag={{ backgroundColor: '#ece9f7', zIndex: 1 }}
      className="relative h-15 border-b border-rule bg-paper-light last:border-b-0 tablet:h-14"
    >
      <td>
        <button
          type="button"
          aria-label={`Pindahkan ${link.title}`}
          onPointerDown={(event) => controls.start(event)}
          onKeyDown={(event) => {
            if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
            event.preventDefault()
            onMove(event.key === 'ArrowUp' ? -1 : 1)
          }}
          className="grid h-11 w-10 cursor-grab touch-none place-items-center rounded-sm text-steel transition-colors hover:text-ink active:cursor-grabbing desktop:ml-1"
        >
          <UiIcon name="grip" className="size-5" />
        </button>
      </td>
      <td className={tone}>
        <LinkIcon name={link.icon} />
      </td>
      <td className={`truncate pr-4 text-lg font-bold ${tone}`}>{link.title}</td>
      <td className="hidden truncate pr-6 text-ink-soft tablet:table-cell">{displayUrl(link.url)}</td>
      <td className="hidden truncate pr-6 text-ink-soft desktop:table-cell">{link.description}</td>
      <td>
        <Switch
          checked={link.visible}
          label={`Tampilkan ${link.title}`}
          onChange={(visible) => void content.setLinkVisible(link.id, visible)}
        />
      </td>
      <td>
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Ubah ${link.title}`}
          className="-ml-2.5 grid size-11 place-items-center rounded-sm transition-colors hover:bg-header"
        >
          <UiIcon name="pencil" className="size-6 tablet:size-5" />
        </button>
      </td>
    </motion.tr>
  )
}
