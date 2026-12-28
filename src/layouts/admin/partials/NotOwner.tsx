import { Button } from '../../../components/ui/Button'
import { useAdmin } from '../../../providers/admin/contexts'

/** Signed in, but not listed as an owner. The address is shown the way the owner list needs it. */
export function NotOwner({ email }: { email: string }) {
  const { auth } = useAdmin()
  return (
    <main className="grid min-h-svh place-items-center bg-board p-4">
      <div className="flex w-full max-w-110 flex-col gap-4 rounded-lg bg-paper-light p-6">
        <h1 className="text-xl font-bold">Akun ini belum punya akses</h1>
        <p className="break-all text-ink-soft select-all">{email}</p>
        <Button className="self-start" onClick={() => void auth.signOut()}>
          Ganti akun
        </Button>
      </div>
    </main>
  )
}
