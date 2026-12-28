import { Suspense, use, useEffect, useMemo, useState } from 'react'
import { Outlet } from 'react-router'
import { BlankPage } from '../../components/ui/BlankPage'
import { type AdminServices, loadAdminServices } from '../../services/adminServices'
import { AdminContext, type SessionState } from './contexts'

// This file is only loaded on admin pages, so visitors never start this.
const services = loadAdminServices()

/** Everything under /admin and /masuk shares one connection and one session. */
export function AdminProvider() {
  return (
    <Suspense fallback={<BlankPage />}>
      <SessionProvider services={services} />
    </Suspense>
  )
}

function SessionProvider({ services }: { services: Promise<AdminServices> }) {
  const { auth, content } = use(services)
  const [session, setSession] = useState<SessionState>(undefined)

  useEffect(() => auth.subscribe(setSession), [auth])

  const value = useMemo(() => ({ auth, content, session }), [auth, content, session])
  return (
    <AdminContext value={value}>
      <Outlet />
    </AdminContext>
  )
}
