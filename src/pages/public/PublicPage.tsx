import { useRef } from 'react'
import { Paper } from '../../components/paper/Paper'
import { Ribbon } from '../../components/paper/Ribbon'
import { useBambooScene } from '../../components/paper/useBambooScene'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useLeafGust } from './hooks/useLeafGust'
import { usePointerDepth } from './hooks/usePointerDepth'
import { usePublicContent } from './hooks/usePublicContent'
import { useSceneOpening } from './hooks/useSceneOpening'
import { useStageLayout } from './hooks/useStageLayout'
import { heroBelowIntro } from './lib/introText'
import { BambooBackdrop } from './partials/BambooBackdrop'
import { HeroCharacter } from './partials/HeroCharacter'
import { LoadFailed } from './partials/LoadFailed'
import { StageContent } from './partials/StageContent'

export function PublicPage() {
  const stageRef = useRef<HTMLElement>(null)
  const layout = useStageLayout()
  const scene = useBambooScene(layout.mode)
  const { state, retry } = usePublicContent()
  const gust = useLeafGust(stageRef)
  const profile = state.status === 'ready' ? state.content.profile : null

  useSceneOpening(stageRef, scene)
  usePointerDepth(stageRef)
  useDocumentTitle(profile?.name)

  return (
    <main ref={stageRef} className="relative overflow-hidden" style={{ height: layout.height }}>
      <Paper />
      {scene !== null && <BambooBackdrop scene={scene} layout={layout} />}
      <HeroCharacter box={heroBelowIntro(layout, profile)} />
      {state.status === 'ready' && <StageContent content={state.content} layout={layout} onTurn={gust} />}
      {state.status === 'failed' && <LoadFailed onRetry={retry} />}
      <Ribbon edge="top" />
      <Ribbon edge="bottom" />
    </main>
  )
}
