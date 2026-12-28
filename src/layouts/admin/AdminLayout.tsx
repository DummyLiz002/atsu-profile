import { Navigate, Outlet } from 'react-router'
import { BlankPage } from '../../components/ui/BlankPage'
import { useAdmin } from '../../providers/admin/contexts'
import type { AdminOutletContext } from './outletContext'
import { AdminNav } from './partials/AdminNav'
import { NotOwner } from './partials/NotOwner'
import { useProfile } from './useProfile'

/** Lets only the owner through. The Firestore rules enforce the same on the server. */
export function AdminLayout() {
  const { session } = useAdmin()

  if (session === undefined) return <BlankPage />
  if (session === null) return <Navigate to="/masuk" replace />
  if (!session.isOwner) return <NotOwner email={session.email} />
  return <AdminShell />
}

function AdminShell() {
  const profile = useProfile()

  return (
    <div className="min-h-svh bg-board pb-17 tablet:pb-0 tablet:pl-24 desktop:pl-54">
      <AdminNav name={profile?.name ?? ''} />
      <main className="tablet:px-6 tablet:py-7 desktop:px-10">
        <Outlet context={{ profile } satisfies AdminOutletContext} />
      </main>
    </div>
  )
}
