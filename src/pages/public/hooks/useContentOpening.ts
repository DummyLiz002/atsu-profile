import { type MotionValue, useMotionValue } from 'motion/react'
import type { RefObject } from 'react'
import { gsap, motionAllowed, SplitText, useGSAP } from './gsap'

/**
 * Brings in the name, the cards and the icons, once they are known.
 * Returns how far the stack of cards has been spread out (0 to 1).
 */
export function useContentOpening(contentRef: RefObject<HTMLElement | null>): MotionValue<number> {
  const spread = useMotionValue(1)

  useGSAP(
    () => {
      const select = gsap.utils.selector(contentRef)

      gsap.matchMedia().add(motionAllowed, () => {
        const timeline = gsap.timeline({ delay: 0.55 })

        const name = select('[data-name]')[0]
        if (name !== undefined) {
          const split = SplitText.create(name, { type: 'words,chars' })
          timeline.from(
            split.chars,
            { autoAlpha: 0, yPercent: 45, duration: 0.6, ease: 'power3.out', stagger: 0.035 },
            0,
          )
          timeline.add(() => split.revert(), 1.2)
        }
        timeline.from(select('[data-bio]'), { autoAlpha: 0, y: 14, duration: 0.6, ease: 'power2.out' }, 0.3)

        const cards = select('[data-cards]')
        if (cards.length > 0) {
          const deal = { spread: 0 }
          spread.set(0)
          timeline.from(cards, { autoAlpha: 0, y: 70, duration: 0.8, ease: 'power3.out' }, 0.25)
          timeline.to(
            deal,
            { spread: 1, duration: 0.95, ease: 'back.out(1.25)', onUpdate: () => spread.set(deal.spread) },
            0.55,
          )
        }

        const cable = select('[data-cable]')
        if (cable.length > 0) {
          timeline.from(cable, { strokeDashoffset: 1, duration: 0.8, ease: 'power2.inOut' }, 0.6)
          timeline.from(
            select('[data-nav-item]'),
            { scale: 0, duration: 0.55, ease: 'back.out(1.8)', stagger: { each: 0.05, from: 'center' } },
            0.75,
          )
        }

        return () => spread.set(1)
      })
    },
    { scope: contentRef },
  )

  return spread
}
