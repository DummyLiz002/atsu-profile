import { type RefObject, useRef } from 'react'
import type { BambooSceneData } from '../../../components/paper/sceneData'
import { growingPoint, gsap, motionAllowed, useGSAP } from './gsap'

/** Bamboo shoots up piece by piece, then its twigs and leaves unfold. */
function growBamboo(stage: HTMLElement): gsap.core.Timeline {
  const timeline = gsap.timeline()

  gsap.utils.toArray<SVGGElement>('[data-kind="culm"]', stage).forEach((culm, index) => {
    const upright = culm.hasAttribute('data-upright')
    const stalk = culm.querySelectorAll('[data-part="segment"], [data-part="node"]')
    const twigs = culm.querySelectorAll('[data-part="twig"]')
    const leaves = culm.querySelectorAll('[data-part="leaf"]')
    const start = index * 0.11
    const growth = 0.75

    timeline.from(
      stalk,
      {
        scaleY: 0,
        scaleX: upright ? 0.7 : 0,
        svgOrigin: growingPoint,
        duration: 0.3,
        ease: 'power2.out',
        stagger: { amount: growth },
      },
      start,
    )
    if (twigs.length > 0) {
      timeline.from(
        twigs,
        { scale: 0, svgOrigin: growingPoint, duration: 0.35, ease: 'power2.out', stagger: 0.12 },
        start + growth * 0.7,
      )
    }
    if (leaves.length > 0) {
      timeline.from(
        leaves,
        { scale: 0, rotation: -30, svgOrigin: growingPoint, duration: 0.7, ease: 'back.out(1.7)', stagger: 0.03 },
        start + growth * 0.7 + 0.25,
      )
    }
  })

  // Vines and loose twigs curl out as one piece.
  timeline.from(
    gsap.utils.toArray('[data-kind="vine"], [data-kind="sprig"]', stage),
    { scale: 0, rotation: 24, svgOrigin: growingPoint, duration: 1.2, ease: 'power3.out', stagger: 0.12 },
    0.45,
  )
  return timeline
}

/** The character swings in from the upper left, like Fanny on her cables. */
function swingIn(hero: HTMLElement): gsap.core.Timeline {
  const { offsetWidth: width, offsetHeight: height } = hero
  return gsap
    .timeline()
    .from(hero, { autoAlpha: 0, duration: 0.25, ease: 'none' }, 0)
    .from(hero, { x: -width * 0.22, duration: 1.15, ease: 'power3.out' }, 0)
    .from(hero, { y: -height * 0.34, duration: 1.15, ease: 'expo.out' }, 0)
    .from(hero, { rotation: -13, transformOrigin: '62% -20%', duration: 1.9, ease: 'elastic.out(1, 0.62)' }, 0)
}

/** The one big moment of the page. It plays once, when the scenery is ready. */
export function useSceneOpening(stageRef: RefObject<HTMLElement | null>, scene: BambooSceneData | null): void {
  const played = useRef(false)

  useGSAP(
    () => {
      const stage = stageRef.current
      if (stage === null || scene === null || played.current) return

      gsap.matchMedia().add(motionAllowed, () => {
        const timeline = gsap.timeline({
          onComplete: () => {
            played.current = true
          },
        })
        timeline.add(growBamboo(stage), 0)
        const hero = stage.querySelector<HTMLElement>('[data-hero]')
        if (hero !== null) timeline.add(swingIn(hero), 0.3)
      })
    },
    { dependencies: [scene], scope: stageRef },
  )
}
