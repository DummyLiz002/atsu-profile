import { useRef } from 'react'
import { clamp } from '../../../lib/math'
import type { LinkItem } from '../../../types/link'
import { useLinkOrder } from '../hooks/useLinkOrder'
import { LinkRow } from './LinkRow'

interface LinksTableProps {
  links: LinkItem[]
  onEdit: (link: LinkItem) => void
}

export function LinksTable({ links, onEdit }: LinksTableProps) {
  const { rows, announcement, startDrag, dragTo, endDrag, moveBy } = useLinkOrder(links)
  const bodyRef = useRef<HTMLTableSectionElement>(null)

  /** All rows are equally tall, so the height of the pointer tells the place. */
  const placeAt = (clientY: number): number => {
    const { top = 0, height = 1 } = bodyRef.current?.getBoundingClientRect() ?? {}
    return clamp(Math.floor(((clientY - top) / height) * rows.length), 0, rows.length - 1)
  }

  return (
    <div className="overflow-hidden bg-paper-light tablet:rounded-lg">
      <table className="w-full table-fixed border-collapse text-left">
        <colgroup>
          <col className="w-11 desktop:w-14" />
          <col className="w-15 desktop:w-18" />
          <col className="tablet:w-39 desktop:w-[18.5%]" />
          <col className="hidden tablet:table-column desktop:w-[26.2%]" />
          <col className="hidden desktop:table-column" />
          <col className="w-17.5 tablet:w-24.5 desktop:w-27" />
          <col className="w-11 tablet:w-14 desktop:w-15" />
        </colgroup>
        <thead className="h-11 bg-header">
          <tr>
            <th scope="col">
              <span className="sr-only">Urutan</span>
            </th>
            <th scope="col" className="font-medium">
              Ikon
            </th>
            <th scope="col" className="font-medium">
              Judul
            </th>
            <th scope="col" className="hidden font-medium tablet:table-cell">
              Alamat link
            </th>
            <th scope="col" className="hidden font-medium desktop:table-cell">
              Deskripsi
            </th>
            <th scope="col" className="font-medium">
              Tampil
            </th>
            <th scope="col" className="font-medium">
              Aksi
            </th>
          </tr>
        </thead>
        <tbody ref={bodyRef}>
          {rows.map((link) => (
            <LinkRow
              key={link.id}
              link={link}
              onEdit={() => onEdit(link)}
              onDragStart={startDrag}
              onDrag={(clientY) => dragTo(link.id, placeAt(clientY))}
              onDragEnd={endDrag}
              onMove={(places) => moveBy(link.id, places)}
            />
          ))}
        </tbody>
      </table>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  )
}
