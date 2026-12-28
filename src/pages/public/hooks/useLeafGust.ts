import { type RefObject, useCallback } from 'react'
import { growingPoint, gsap, motionAllowed } from './gsap'

/** Turning the cards makes a breath of wind: the leaves bend along and settle again. */
export function useLeafGust(stageRef: RefObject<HTMLElement | null>): (direction: number) => void {
  return useCallback(
    (direction: number) => {
      const leaves = stageRef.current?.querySelectorAll('[data-kind="culm"] [data-part="leaf"]')
      if (leaves === undefined || leaves.length === 0 || !window.matchMedia(motionAllowed).matches) return

      gsap.to(leaves, {
        keyframes: [
          { rotation: () => direction * gsap.utils.random(6, 13), duration: 0.28, ease: 'power2.out' },
          { rotation: 0, duration: 1.5, ease: 'elastic.out(1, 0.38)' },
        ],
        scale: 1,
        svgOrigin: growingPoint,
        stagger: { amount: 0.18, from: direction > 0 ? 'end' : 'start' },
        overwrite: true,
      })
    },
    [stageRef],
  )
}
