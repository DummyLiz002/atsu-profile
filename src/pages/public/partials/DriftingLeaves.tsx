import type { CSSProperties } from 'react'
import type { BambooSceneData } from '../../../components/paper/sceneData'

interface DriftingLeavesProps {
  scene: BambooSceneData
  width: number
  height: number
}

const boxSize = 64

/**
 * The loose leaves of the drawing, slowly falling. They are separate small
 * elements so the browser can move them without redrawing the bamboo.
 */
export function DriftingLeaves({ scene, width, height }: DriftingLeavesProps) {
  const leaves = scene.groups.filter((group) => group.kind === 'drift').map((group) => group.parts[0])
  // Same fit as the drawing itself: cover the stage, centred.
  const scale = Math.max(width / scene.width, height / scene.height)
  const left = (width - scene.width * scale) / 2
  const top = (height - scene.height * scale) / 2

  return leaves.map((leaf, index) => {
    const [x, y] = leaf.origin
    const style: CSSProperties & Record<`--${string}`, string> = {
      left: left + (x - boxSize / 2) * scale,
      top: top + (y - boxSize / 2) * scale,
      width: boxSize * scale,
      '--drift-duration': `${11 + (index % 3) * 2.5}s`,
      '--drift-delay': `${1.6 + index * 1.7}s`,
    }
    return (
      <svg
        key={`${x}-${y}`}
        viewBox={`${x - boxSize / 2} ${y - boxSize / 2} ${boxSize} ${boxSize}`}
        className="absolute animate-leaf-drift fill-white/62 motion-reduce:animate-none"
        style={style}
        aria-hidden="true"
      >
        <path d={leaf.d} />
      </svg>
    )
  })
}
