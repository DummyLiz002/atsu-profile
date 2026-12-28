import fannySmall from '../../../assets/characters/fanny-small.webp'
import fanny from '../../../assets/characters/fanny.webp'
import type { Box } from '../lib/stageLayout'

const fade = 'linear-gradient(#000 72%, transparent 98%)'

export function HeroCharacter({ box }: { box: Box }) {
  return (
    <div
      className="pointer-events-none absolute"
      style={{ left: box.x, top: box.y, width: box.width, height: box.height }}
      data-depth="22"
    >
      <img
        src={fanny}
        srcSet={`${fannySmall} 1200w, ${fanny} 2048w`}
        sizes={`${Math.round(box.width)}px`}
        alt=""
        fetchPriority="high"
        draggable={false}
        className="size-full will-change-transform"
        style={{ maskImage: fade }}
        data-hero
      />
    </div>
  )
}
