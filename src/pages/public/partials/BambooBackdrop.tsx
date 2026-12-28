import { BambooScene } from '../../../components/paper/BambooScene'
import type { BambooSceneData } from '../../../components/paper/sceneData'
import type { StageLayout } from '../lib/stageLayout'
import { DriftingLeaves } from './DriftingLeaves'

interface BambooBackdropProps {
  scene: BambooSceneData
  layout: StageLayout
}

export function BambooBackdrop({ scene, layout }: BambooBackdropProps) {
  return (
    <div className="absolute inset-0" data-depth="8">
      <BambooScene scene={scene} />
      <DriftingLeaves scene={scene} width={layout.width} height={layout.height} />
    </div>
  )
}
