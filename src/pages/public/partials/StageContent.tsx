import { useMemo, useRef } from 'react'
import type { PublicContent } from '../../../services/content/types'
import { useArrowKeys } from '../hooks/useArrowKeys'
import { useCarousel } from '../hooks/useCarousel'
import { useContentOpening } from '../hooks/useContentOpening'
import { cardStep } from '../lib/cardGeometry'
import { fillRing } from '../lib/ring'
import type { StageLayout } from '../lib/stageLayout'
import { IconNav } from './IconNav'
import { LinkCarousel } from './LinkCarousel'
import { ProfileIntro } from './ProfileIntro'

interface StageContentProps {
  content: PublicContent
  layout: StageLayout
  onTurn: (direction: number) => void
}

export function StageContent({ content, layout, onTurn }: StageContentProps) {
  const { profile, links } = content
  const contentRef = useRef<HTMLDivElement>(null)
  const ring = useMemo(() => fillRing(links), [links])
  const carousel = useCarousel({ count: ring.length, step: cardStep(layout.cards), onTurn })
  const spread = useContentOpening(contentRef)
  const canTurn = links.length > 1

  useArrowKeys(carousel.moveBy, canTurn)

  return (
    <div ref={contentRef} className="absolute inset-0">
      <ProfileIntro profile={profile} layout={layout.intro} />
      {links.length > 0 && <LinkCarousel ring={ring} carousel={carousel} layout={layout} spread={spread} />}
      {canTurn && <IconNav links={links} ring={ring} carousel={carousel} layout={layout.nav} />}
    </div>
  )
}
