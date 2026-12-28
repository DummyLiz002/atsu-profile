import { type MotionValue, motion, useMotionTemplate, useTransform } from 'motion/react'
import { captionVeil } from '../../../components/link-card/captionVeil'
import { titleSize } from '../../../components/link-card/titleSize'
import { buttonStyles } from '../../../components/ui/buttonStyles'
import { lerp } from '../../../lib/math'
import type { LinkItem } from '../../../types/link'
import { captionSpacing, sideDescriptionRoom } from '../lib/captionLayout'
import { type CardGeometry, captionFade } from '../lib/cardGeometry'
import type { CardsLayout } from '../lib/stageLayout'

interface CardCaptionProps {
  link: LinkItem
  isActive: boolean
  geometry: MotionValue<CardGeometry>
  layout: CardsLayout
}

const { titleLineHeight, descriptionLineHeight, sideGap, activeGap, buttonGap } = captionSpacing

/**
 * The text of a card. The title is the fixed point: it keeps its line breaks
 * and its place on the card while the card grows. What differs between a side
 * card and the active one is set twice, each at its final width, and fades.
 */
export function CardCaption({ link, isActive, geometry, layout }: CardCaptionProps) {
  const { active, next, activeText, sideText, buttonHeight } = layout
  const activeWidth = active.width - activeText.padding * 2
  const sideWidth = next.width - sideText.padding * 2

  // In em, so the title wraps the same way at every size.
  const titleRoom = Math.min(activeWidth / activeText.title, sideWidth / sideText.title)
  const baseTitle = titleSize(link.title, activeText.title, titleRoom)
  const titleWidth = `${(titleRoom * activeText.title) / baseTitle}em`

  const padding = useTransform(() => geometry.get().padding)
  const fontSize = useTransform(() => baseTitle * geometry.get().titleScale)
  const textGap = useTransform(() => lerp(sideGap, activeGap, geometry.get().focus))
  // A row of `0.4fr` is 40% as high as its content, so the room for the
  // description and button grows evenly, whatever the length of the text.
  const focus = useTransform(() => geometry.get().focus)
  const detailsRow = useMotionTemplate`${focus}fr`
  const detailsOpacity = useTransform(() => captionFade(geometry.get().focus).active)
  const sideOpacity = useTransform(() => captionFade(geometry.get().focus).side)
  const fullSideRoom = sideDescriptionRoom(layout)
  const sideRoom = useTransform(() => (1 - geometry.get().focus) * fullSideRoom)

  return (
    <motion.div className={`absolute inset-x-0 bottom-0 ${captionVeil}`} style={{ padding }}>
      <motion.h2
        className="font-display font-semibold text-balance"
        style={{ fontSize, width: titleWidth, lineHeight: titleLineHeight }}
      >
        {link.title}
      </motion.h2>
      <motion.div className="relative" style={{ marginTop: textGap, lineHeight: descriptionLineHeight }}>
        <motion.p
          className="absolute top-0 left-0 line-clamp-2 wrap-break-word text-ink-soft"
          style={{ width: sideWidth, fontSize: sideText.description, opacity: sideOpacity }}
          aria-hidden="true"
        >
          {link.description}
        </motion.p>
        <motion.div className="grid grid-cols-1 items-start" style={{ gridTemplateRows: detailsRow, opacity: detailsOpacity }}>
          <div className={`flex min-h-0 flex-col ${isActive ? '' : 'pointer-events-none'}`}>
            <p
              className="line-clamp-2 wrap-break-word text-ink-soft"
              style={{ width: activeWidth, fontSize: activeText.description }}
            >
              {link.description}
            </p>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              tabIndex={isActive ? 0 : -1}
              className={`${buttonStyles.primary} w-full rounded-md px-4 focus-visible:-outline-offset-4 focus-visible:outline-paper-light`}
              style={{ height: buttonHeight, marginTop: buttonGap }}
            >
              <span className="truncate">Buka {link.title}</span>
            </a>
          </div>
        </motion.div>
        <motion.div style={{ height: sideRoom }} />
      </motion.div>
    </motion.div>
  )
}
