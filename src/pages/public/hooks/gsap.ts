import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, SplitText)

// Follow the clock instead of stretching the animation on a struggling device:
// the links have to be there on time, even if a few frames are skipped.
gsap.ticker.lagSmoothing(0)

export const motionAllowed = '(prefers-reduced-motion: no-preference)'

/** Growing point of a drawn piece, read from the markup. */
export const growingPoint = (_index: number, element: Element): string => element.getAttribute('data-origin') ?? '0 0'

export { gsap, SplitText, useGSAP }
