import { type MotionStyle, type MotionValue, motion, useMotionTemplate, useTransform } from 'motion/react'
import { LinkCardArt } from '../../../components/link-card/LinkCardArt'
import { ringOffset } from '../../../lib/math'
import type { LinkItem } from '../../../types/link'
import { cardGeometry } from '../lib/cardGeometry'
import type { CardsLayout } from '../lib/stageLayout'
import { CardCaption } from './CardCaption'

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
      <CardCaption link={link} isActive={isActive} geometry={geometry} layout={layout} />
    </motion.article>
  )
}
