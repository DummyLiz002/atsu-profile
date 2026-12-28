import { type BambooSceneData, growsUpwards } from './sceneData'

/**
 * Draws the bamboo as separate pieces. Each one carries its growing point so
 * that animations can unfold it from the right place.
 */
export function BambooScene({ scene }: { scene: BambooSceneData }) {
  return (
    <svg
      viewBox={`0 0 ${scene.width} ${scene.height}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full overflow-visible fill-white opacity-62"
      aria-hidden="true"
    >
      {scene.groups
        .filter((group) => group.kind !== 'drift')
        .map((group, index) => (
          <g
            key={index}
            data-kind={group.kind}
            data-upright={growsUpwards(group) || undefined}
            data-origin={group.parts[0].origin.join(' ')}
          >
            {group.parts.map((part, partIndex) => (
              <path key={partIndex} d={part.d} data-part={part.part} data-origin={part.origin.join(' ')} />
            ))}
          </g>
        ))}
    </svg>
  )
}
