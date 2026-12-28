import { useCallback, useEffect, useState } from 'react'
import { useAdmin } from '../../providers/admin/contexts'

/** Closing the Google window is a choice, not a problem to report. */
const cancelled = new Set(['auth/popup-closed-by-user', 'auth/cancelled-popup-request'])

function messageFor(error: unknown): string | null {
  const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : ''
  if (cancelled.has(code)) return null
  if (code === 'auth/popup-blocked') return 'Jendela Google diblokir browser. Izinkan pop-up, lalu coba lagi.'
  if (code === 'auth/network-request-failed') return 'Belum tersambung ke Google. Periksa internetmu.'
  if (code === 'auth/unauthorized-domain') return 'Domain ini belum diizinkan di Firebase Authentication.'
  return 'Belum berhasil masuk. Coba lagi.'
}

/** `unprepared` means the Google window could not be loaded; the button tries again. */
type SignInStatus = 'preparing' | 'unprepared' | 'ready' | 'signing-in'

export function useSignIn() {
  const { auth } = useAdmin()
  const [status, setStatus] = useState<SignInStatus>('preparing')
  const [error, setError] = useState<string | null>(null)

  const prepare = useCallback(
    () =>
      auth.prepareSignIn().then(
        () => setStatus('ready'),
        (reason: unknown) => {
          setError(messageFor(reason))
          setStatus('unprepared')
        },
      ),
    [auth],
  )

  useEffect(() => {
    void prepare()
  }, [prepare])

  const retry = () => {
    setError(null)
    setStatus('preparing')
    void prepare()
  }

  // Nothing may be awaited before `auth.signIn`, or the click expires.
  const signIn = () => {
    setError(null)
    setStatus('signing-in')
    auth
      .signIn()
      .catch((reason: unknown) => setError(messageFor(reason)))
      .finally(() => setStatus('ready'))
  }

  return { status, error, signIn, retry }
}
