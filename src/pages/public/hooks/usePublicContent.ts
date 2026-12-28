import { useCallback, useEffect, useState } from 'react'
import { loadPublicContent } from '../../../services/content/publicContent'
import type { PublicContent } from '../../../services/content/types'

type State = { status: 'loading' } | { status: 'failed' } | { status: 'ready'; content: PublicContent }

export function usePublicContent() {
  const [state, setState] = useState<State>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let current = true
    loadPublicContent().then(
      (content) => current && setState({ status: 'ready', content }),
      () => current && setState({ status: 'failed' }),
    )
    return () => {
      current = false
    }
  }, [attempt])

  const retry = useCallback(() => {
    setState({ status: 'loading' })
    setAttempt((count) => count + 1)
  }, [])

  return { state, retry }
}
