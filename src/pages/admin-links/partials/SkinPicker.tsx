import { type SkinId, skins } from '../../../config/skins'
import { RoundChoice } from './RoundChoice'

export function SkinPicker({ value, onChange }: { value: SkinId; onChange: (skin: SkinId) => void }) {
  return (
    <RoundChoice legend="Skin" name="skin" options={skins} value={value} onChange={onChange}>
      {(skin) => <img src={skin.face} alt="" className="size-full" />}
    </RoundChoice>
  )
}
