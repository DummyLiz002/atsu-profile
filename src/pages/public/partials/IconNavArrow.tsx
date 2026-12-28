import { UiIcon } from '../../../components/icons/Icon'
import type { Point } from '../lib/navGeometry'

interface IconNavArrowProps {
  direction: 'previous' | 'next'
  at: Point
  onClick: () => void
}

export function IconNavArrow({ direction, at, onClick }: IconNavArrowProps) {
  const isPrevious = direction === 'previous'
  return (
    <div className="absolute -translate-1/2" style={{ left: at.x, top: at.y }}>
      <button
        type="button"
        onClick={onClick}
        aria-label={isPrevious ? 'Link sebelumnya' : 'Link berikutnya'}
        className="group grid size-12 place-items-center rounded-full border-[1.5px] border-steel bg-paper-light transition-colors hover:bg-paper-deep"
        data-nav-item
      >
        <UiIcon
          name={isPrevious ? 'chevronLeft' : 'chevronRight'}
          className={`size-6 transition-transform duration-200 ease-settle ${
            isPrevious ? 'group-active:-translate-x-1' : 'group-active:translate-x-1'
          }`}
        />
      </button>
    </div>
  )
}
