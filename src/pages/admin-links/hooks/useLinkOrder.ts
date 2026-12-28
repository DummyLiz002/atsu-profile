import { useEffect, useRef, useState } from 'react'
import { moveItem } from '../../../lib/move'
import { useAdmin } from '../../../providers/admin/contexts'
import type { LinkItem } from '../../../types/link'

const sameOrder = (a: readonly LinkItem[], b: readonly LinkItem[]): boolean =>
  a.length === b.length && a.every((link, index) => link.id === b[index].id)

/**
 * Keeps the rows where the user drags them and stores the order on release.
 * New data from the server waits while a row is being dragged.
 */
export function useLinkOrder(links: LinkItem[]) {
  const { content } = useAdmin()
  const [rows, setRows] = useState(links)
  const [announcement, setAnnouncement] = useState('')
  const isDragging = useRef(false)
  // Pointer events can arrive faster than React renders, so they read this.
  const latest = useRef(links)

  const show = (next: LinkItem[]) => {
    latest.current = next
    setRows(next)
  }

  useEffect(() => {
    if (isDragging.current) return
    latest.current = links
    setRows(links)
  }, [links])

  const store = () => {
    const next = latest.current
    if (sameOrder(next, links)) return
    content.reorderLinks(next.map((link) => link.id)).catch(() => {
      show(links)
      setAnnouncement('Urutan belum tersimpan')
    })
  }

  const moveTo = (id: string, index: number): boolean => {
    const from = latest.current.findIndex((link) => link.id === id)
    if (from < 0 || index < 0 || index >= latest.current.length || index === from) return false
    show(moveItem(latest.current, from, index))
    return true
  }

  return {
    rows,
    announcement,
    startDrag() {
      isDragging.current = true
    },
    dragTo: moveTo,
    endDrag() {
      isDragging.current = false
      store()
    },
    moveBy(id: string, places: number) {
      const index = latest.current.findIndex((link) => link.id === id) + places
      if (!moveTo(id, index)) return
      store()
      setAnnouncement(`${latest.current[index].title} pindah ke urutan ${index + 1}`)
    },
  }
}
