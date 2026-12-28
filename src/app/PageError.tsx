import { useEffect } from 'react'
import { useRouteError } from 'react-router'
import { Button } from '../components/ui/Button'

/** Shown when a page cannot be loaded, for example right after a new version went live. */
export function PageError() {
  const error = useRouteError()
  useEffect(() => console.error(error), [error])

  return (
    <main className="grid min-h-svh place-content-center justify-items-center gap-4 p-6 text-center" role="alert">
      <h1 className="text-xl font-bold">Halaman ini belum bisa dimuat</h1>
      <Button onClick={() => window.location.reload()}>Muat ulang</Button>
    </main>
  )
}
