import { useMemo } from 'react'
import type { LinkItem } from '../../../types/link'
import type { Carousel } from '../hooks/useCarousel'
import { navGeometry } from '../lib/navGeometry'
import type { NavLayout } from '../lib/stageLayout'
import { IconNavArrow } from './IconNavArrow'
import { IconNavItem } from './IconNavItem'

interface IconNavProps {
  links: readonly LinkItem[]
  ring: readonly LinkItem[]
  carousel: Carousel
  layout: NavLayout
}

/** The icons on the cable. They stand still when they all fit, and rotate when they do not. */
export function IconNav({ links, ring, carousel, layout }: IconNavProps) {
  const geometry = useMemo(() => navGeometry(links.length, layout), [links.length, layout])
  const items = geometry.rotates ? ring : links

  return (
    <nav aria-label="Pilih link">
      <svg className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
        <path
          d={geometry.cable}
          pathLength={1}
          strokeDasharray={1}
          className="fill-none stroke-steel stroke-[1.5]"
          data-cable
        />
      </svg>
      {items.map((link, index) => (
        <IconNavItem
          key={`${link.id}-${index}`}
          link={link}
          index={index}
          count={items.length}
          position={carousel.position}
          geometry={geometry}
          visiblePlaces={layout.visibleWhenRotating}
          isActive={carousel.activeIndex % items.length === index}
          onSelect={() => carousel.moveTo(index, items.length)}
        />
      ))}
      <IconNavArrow direction="previous" at={geometry.previousArrow} onClick={() => carousel.moveBy(-1)} />
      <IconNavArrow direction="next" at={geometry.nextArrow} onClick={() => carousel.moveBy(1)} />
    </nav>
  )
}
