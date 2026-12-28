import { type MotionValue, motion, useTransform } from 'motion/react'
import { LinkIcon } from '../../../components/icons/Icon'
import { clamp, ringOffset } from '../../../lib/math'
import type { LinkItem } from '../../../types/link'
import type { NavGeometry } from '../lib/navGeometry'

interface IconNavItemProps {
  link: LinkItem
  index: number
  count: number
  position: MotionValue<number>
  geometry: NavGeometry
  visiblePlaces: number
  isActive: boolean
  onSelect: () => void
}

const buttonSize = 60
const restingScale = 48 / buttonSize

export function IconNavItem(props: IconNavItemProps) {
  const { link, index, count, position, geometry, visiblePlaces, isActive, onSelect } = props

  const offset = useTransform(() => ringOffset(index, position.get(), count))
  const place = () => (geometry.rotates ? offset.get() : index - (count - 1) / 2)
  const x = useTransform(() => geometry.at(place()).x - buttonSize / 2)
  const y = useTransform(() => geometry.at(place()).y - buttonSize / 2)

  // Icons that rotate out of the row fade before they reach the arrows.
  const edge = (visiblePlaces - 1) / 2
  const opacity = useTransform(() =>
    geometry.rotates ? 1 - clamp((Math.abs(offset.get()) - edge) / 0.45, 0, 1) : 1,
  )
  const visibility = useTransform(() => (opacity.get() > 0 ? 'visible' : 'hidden'))

  const closeness = useTransform(() => 1 - Math.min(1, Math.abs(offset.get())))
  const discScale = useTransform(closeness, [0, 1], [restingScale, 1])
  const discColor = useTransform(closeness, [0, 1], ['#d8d2e8', '#512a9a'])
  const borderColor = useTransform(closeness, [0, 1], ['#756b8e', '#512a9a'])
  const iconColor = useTransform(closeness, [0, 1], ['#53496d', '#fbfafd'])
  const iconScale = useTransform(closeness, [0, 1], [24 / 28, 1])

  return (
    <motion.div className="absolute top-0 left-0" style={{ x, y, opacity, visibility }}>
      <button
        type="button"
        onClick={onSelect}
        aria-label={link.title}
        aria-current={isActive}
        className="group relative grid size-15 place-items-center rounded-full"
        data-nav-item
      >
        <motion.span
          className="absolute inset-0 rounded-full border-2"
          style={{ scale: discScale, backgroundColor: discColor, borderColor }}
        />
        <motion.span className="relative grid place-items-center" style={{ scale: iconScale, color: iconColor }}>
          <LinkIcon
            name={link.icon}
            className="size-7 transition-transform duration-200 ease-settle group-hover:-translate-y-0.5"
          />
        </motion.span>
      </button>
    </motion.div>
  )
}
