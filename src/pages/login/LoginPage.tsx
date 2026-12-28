import { Navigate } from 'react-router'
import { BambooScene } from '../../components/paper/BambooScene'
import { Paper } from '../../components/paper/Paper'
import { Ribbon } from '../../components/paper/Ribbon'
import { useBambooScene } from '../../components/paper/useBambooScene'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useAdmin } from '../../providers/admin/contexts'
import { LoginPanel } from './partials/LoginPanel'

export function LoginPage() {
  const { session } = useAdmin()
  const isWide = useMediaQuery('(min-width: 43.75rem)')
  const scene = useBambooScene(isWide ? 'desktop' : 'mobile')
  useDocumentTitle('Masuk')

  if (session) return <Navigate to="/admin" replace />

  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden p-4">
      <Paper />
      {scene !== null && <BambooScene scene={scene} />}
      <Ribbon edge="top" />
      <Ribbon edge="bottom" />
      {session === null && <LoginPanel />}
    </main>
  )
}
