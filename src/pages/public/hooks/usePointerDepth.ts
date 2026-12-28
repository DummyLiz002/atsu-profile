import type { RefObject } from 'react'
import { gsap, motionAllowed, useGSAP } from './gsap'

/**
 * Layers marked with `data-depth` follow the mouse by that many pixels, which
 * separates the character from the bamboo behind her. Mouse only: on touch
 * screens there is no pointer to follow.
 */
export function usePointerDepth(stageRef: RefObject<HTMLElement | null>): void {
  useGSAP(
    () => {
      gsap.matchMedia().add(`${motionAllowed} and (hover: hover) and (pointer: fine)`, () => {
        const layers = gsap.utils.toArray<HTMLElement>('[data-depth]', stageRef.current).map((element) => ({
          depth: Number(element.dataset.depth),
          x: gsap.quickTo(element, 'x', { duration: 0.9, ease: 'power3.out' }),
          y: gsap.quickTo(element, 'y', { duration: 0.9, ease: 'power3.out' }),
        }))

        const follow = (event: PointerEvent) => {
          const fromCenterX = event.clientX / window.innerWidth - 0.5
          const fromCenterY = event.clientY / window.innerHeight - 0.5
          for (const layer of layers) {
            layer.x(-fromCenterX * layer.depth)
            layer.y(-fromCenterY * layer.depth)
          }
        }
        window.addEventListener('pointermove', follow, { passive: true })
        return () => window.removeEventListener('pointermove', follow)
      })
    },
    { scope: stageRef },
  )
}
