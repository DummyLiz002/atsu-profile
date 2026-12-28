import { type RefObject, useEffect, useRef } from 'react'

/** Closes a popover on a click elsewhere or on Escape, leaving the dialog around it open. */
export function useDismiss(
  ref: RefObject<HTMLElement | null>,
  isOpen: boolean,
  onOutsideClick: () => void,
  onEscape: () => void,
): void {
  const handlers = useRef({ onOutsideClick, onEscape })
  useEffect(() => {
    handlers.current = { onOutsideClick, onEscape }
  })

  useEffect(() => {
    if (!isOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !ref.current?.contains(event.target)) handlers.current.onOutsideClick()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      handlers.current.onEscape()
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('keydown', onKeyDown, true)
    }
  }, [isOpen, ref])
}
