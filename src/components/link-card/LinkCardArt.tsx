import cardBamboo from '../../assets/ornaments/card.svg'
import { type CardBackgroundId, cardBackgroundColor } from '../../config/cardBackgrounds'
import { type SkinId, skinImage } from '../../config/skins'

interface LinkCardArtProps {
  skin: SkinId
  background: CardBackgroundId
  /** The pale fade behind the text. Turn it off when the card shows no text. */
  shaded?: boolean
}

const glow =
  'radial-gradient(50% 50% at 50% 36%, rgb(255 255 255 / .55), rgb(255 255 255 / .44) 25%, rgb(255 255 255 / .22) 50%, rgb(255 255 255 / .07) 75%, transparent), linear-gradient(rgb(255 255 255 / 0), rgb(255 255 255 / .62) 87%)'

const shade =
  'linear-gradient(rgb(244 241 245 / 0), rgb(244 241 245 / .85) 46%, rgb(244 241 245 / .98) 62%, rgb(244 241 245))'

/**
 * The picture side of a card: colour, light, bamboo, character and gold frame.
 * The fade height follows the `--card-shade` variable of the card around it.
 */
export function LinkCardArt({ skin, background, shaded = true }: LinkCardArtProps) {
  return (
    <div
      className="absolute inset-0 transition-colors duration-300"
      style={{ backgroundColor: cardBackgroundColor(background) }}
      aria-hidden="true"
    >
      <div className="absolute inset-0" style={{ backgroundImage: glow }} />
      <img src={cardBamboo} alt="" draggable={false} className="absolute inset-0 size-full opacity-42" />
      <img
        key={skin}
        src={skinImage(skin)}
        alt=""
        draggable={false}
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
      {shaded && (
        <div className="absolute inset-x-0 bottom-0 h-(--card-shade,66%)" style={{ backgroundImage: shade }} />
      )}
      <div className="pointer-events-none absolute inset-2.5 z-10 rounded-[3px] border border-gold/75" />
    </div>
  )
}
