import { createBrowserRouter, Navigate } from 'react-router'
import { BlankPage } from '../components/ui/BlankPage'
import { PublicPage } from '../pages/public/PublicPage'
import { PageError } from './PageError'

/** The admin area is loaded on demand, so visitors never download it. */
export const router = createBrowserRouter([
  { path: '/', element: <PublicPage />, errorElement: <PageError /> },
  {
    HydrateFallback: BlankPage,
    errorElement: <PageError />,
    lazy: async () => ({ Component: (await import('../providers/admin/AdminProvider')).AdminProvider }),
    children: [
      {
        path: 'masuk',
        lazy: async () => ({ Component: (await import('../pages/login/LoginPage')).LoginPage }),
      },
      {
        path: 'admin',
        lazy: async () => ({ Component: (await import('../layouts/admin/AdminLayout')).AdminLayout }),
        children: [
          {
            index: true,
            lazy: async () => ({ Component: (await import('../pages/admin-links/AdminLinksPage')).AdminLinksPage }),
          },
          {
            path: 'profil',
            lazy: async () => ({
              Component: (await import('../pages/admin-profile/AdminProfilePage')).AdminProfilePage,
            }),
          },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
