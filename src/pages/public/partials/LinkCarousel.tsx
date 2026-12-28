import { type MotionValue, motion } from 'motion/react'
import type { LinkItem } from '../../../types/link'
import type { Carousel } from '../hooks/useCarousel'
import type { StageLayout } from '../lib/stageLayout'
import { CarouselCard } from './CarouselCard'

interface LinkCarouselProps {
  ring: readonly LinkItem[]
  carousel: Carousel
  layout: StageLayout
  spread: MotionValue<number>
}

export function LinkCarousel({ ring, carousel, layout, spread }: LinkCarouselProps) {
  const active = ring[carousel.activeIndex]
  const { active: middle, next } = layout.cards

  return (
    <section aria-label="Link" aria-roledescription="carousel" data-cards>
      <motion.div
        className="absolute inset-x-0 cursor-grab touch-pan-y active:cursor-grabbing"
        style={{ top: middle.y, height: Math.max(middle.height, next.y + next.height - middle.y) }}
        {...carousel.panHandlers}
        onClickCapture={(event) => {
          if (carousel.wasSwiped()) {
            event.preventDefault()
            event.stopPropagation()
          }
        }}
      >
        <div className="absolute left-0" style={{ top: -middle.y }}>
          {ring.map((link, index) => (
            <CarouselCard
              key={`${link.id}-${index}`}
              link={link}
              index={index}
              count={ring.length}
              isActive={index === carousel.activeIndex}
              position={carousel.position}
              spread={spread}
              layout={layout.cards}
              onSelect={() => carousel.moveTo(index, ring.length)}
            />
          ))}
        </div>
      </motion.div>
      <p className="sr-only" aria-live="polite">
        {active.title}
      </p>
    </section>
  )
}
