import { useEffect, useState } from 'react'
import { getStageLayout, type StageLayout } from '../lib/stageLayout'

const measure = (): StageLayout => getStageLayout(document.documentElement.clientWidth, window.innerHeight)

export function useStageLayout(): StageLayout {
  const [layout, setLayout] = useState(measure)

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setLayout((previous) => {
          const next = measure()
          // Phones hide their address bar while touching the page. Ignoring
          // that small height change keeps the cards from jumping.
          const onlyBarMoved =
            next.mode === 'mobile' &&
            next.width === previous.width &&
            Math.abs(window.innerHeight - previous.height) < 100
          return onlyBarMoved ? previous : next
        })
      })
    }
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', update)
    }
  }, [])

  return layout
}
