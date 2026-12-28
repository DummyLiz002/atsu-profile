import { useState } from 'react'
import { useAdmin } from '../../providers/admin/contexts'

/** Closing the Google window is a choice, not a problem to report. */
const cancelled = new Set(['auth/popup-closed-by-user', 'auth/cancelled-popup-request'])

function messageFor(error: unknown): string | null {
  const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : ''
  if (cancelled.has(code)) return null
  if (code === 'auth/popup-blocked') return 'Jendela Google diblokir browser. Izinkan pop-up, lalu coba lagi.'
  if (code === 'auth/network-request-failed') return 'Tidak ada koneksi internet.'
  if (code === 'auth/unauthorized-domain') return 'Domain ini belum diizinkan di Firebase Authentication.'
  return 'Belum berhasil masuk. Coba lagi.'
}

export function useSignIn() {
  const { auth } = useAdmin()
  const [isPending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const signIn = async () => {
    setPending(true)
    setError(null)
    try {
      await auth.signIn()
    } catch (reason) {
      setError(messageFor(reason))
    } finally {
      setPending(false)
    }
  }

  return { signIn: () => void signIn(), isPending, error }
}
