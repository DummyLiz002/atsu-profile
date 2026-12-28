import { type MotionStyle, type MotionValue, motion, useMotionTemplate, useTransform } from 'motion/react'
import { LinkCardArt } from '../../../components/link-card/LinkCardArt'
import { titleSize } from '../../../components/link-card/titleSize'
import { buttonStyles } from '../../../components/ui/buttonStyles'
import { ringOffset } from '../../../lib/math'
import type { LinkItem } from '../../../types/link'
import { cardGeometry } from '../lib/cardGeometry'
import type { CardsLayout } from '../lib/stageLayout'

interface CarouselCardProps {
  link: LinkItem
  index: number
  count: number
  isActive: boolean
  position: MotionValue<number>
  spread: MotionValue<number>
  layout: CardsLayout
  onSelect: () => void
}

const descriptionLineHeight = 1.3

export function CarouselCard({ link, index, count, isActive, position, spread, layout, onSelect }: CarouselCardProps) {
  const geometry = useTransform(() =>
    cardGeometry(count === 1 ? 0 : ringOffset(index, position.get(), count), layout, spread.get()),
  )
  const x = useTransform(() => geometry.get().x)
  const y = useTransform(() => geometry.get().y)
  const width = useTransform(() => geometry.get().width)
  const height = useTransform(() => geometry.get().height)
  const opacity = useTransform(() => geometry.get().opacity)
  const zIndex = useTransform(() => geometry.get().zIndex)
  const visibility = useTransform(() => (geometry.get().opacity > 0 ? 'visible' : 'hidden'))
  const shade = useTransform(() => geometry.get().shade)
  const shadeHeight = useMotionTemplate`${shade}px`

  const baseTitle = titleSize(link.title, layout.activeText.title)
  const fontSize = useTransform(() => baseTitle * geometry.get().titleScale)
  const padding = useTransform(() => geometry.get().padding)
  const textGap = useTransform(() => 4 + geometry.get().focus * 8)
  // Side cards keep room for two lines, so their titles line up.
  const descriptionHeight = useTransform(
    () => (1 - geometry.get().focus) * 2 * descriptionLineHeight * layout.activeText.description,
  )
  const buttonSpace = useTransform(() => geometry.get().focus * (layout.buttonHeight + 14))
  // The button appears in the last part of the way, once there is room for it.
  const buttonOpacity = useTransform(() => Math.max(0, geometry.get().focus * 2 - 1))

  const cardStyle: MotionStyle & Record<'--card-shade', MotionValue<string>> = {
    x,
    y,
    width,
    height,
    opacity,
    zIndex,
    visibility,
    '--card-shade': shadeHeight,
  }

  return (
    <motion.article
      className="absolute top-0 left-0 overflow-hidden rounded-md shadow-card will-change-transform contain-layout"
      style={cardStyle}
      aria-hidden={!isActive}
      onClick={isActive ? undefined : onSelect}
    >
      <LinkCardArt skin={link.skin} background={link.background} />
      <motion.div className="absolute inset-x-0 bottom-0" style={{ padding }}>
        <motion.h2 className="font-display leading-[1.12] font-semibold text-balance" style={{ fontSize }}>
          {link.title}
        </motion.h2>
        <motion.p
          className="line-clamp-2 text-ink-soft"
          style={{
            marginTop: textGap,
            minHeight: descriptionHeight,
            fontSize: layout.activeText.description,
            lineHeight: descriptionLineHeight,
          }}
        >
          {link.description}
        </motion.p>
        <motion.div className="flex items-end overflow-hidden" style={{ height: buttonSpace, opacity: buttonOpacity }}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            tabIndex={isActive ? 0 : -1}
            className={`${buttonStyles.primary} w-full rounded-md px-4 focus-visible:-outline-offset-4 focus-visible:outline-paper-light`}
            style={{ height: layout.buttonHeight }}
          >
            <span className="truncate">Buka {link.title}</span>
          </a>
        </motion.div>
      </motion.div>
    </motion.article>
  )
}
