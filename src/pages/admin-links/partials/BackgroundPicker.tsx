import { type CardBackgroundId, cardBackgrounds } from '../../../config/cardBackgrounds'
import { RoundChoice } from './RoundChoice'

interface BackgroundPickerProps {
  value: CardBackgroundId
  onChange: (background: CardBackgroundId) => void
}

export function BackgroundPicker({ value, onChange }: BackgroundPickerProps) {
  return (
    <RoundChoice legend="Latar" name="background" options={cardBackgrounds} value={value} onChange={onChange}>
      {(background) => <span className="block size-full" style={{ backgroundColor: background.color }} />}
    </RoundChoice>
  )
}
