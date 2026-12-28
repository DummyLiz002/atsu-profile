import { UiIcon } from '../../components/icons/Icon'
import { Button } from '../../components/ui/Button'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useAdminOutlet } from '../../layouts/admin/outletContext'
import { PageHeader } from '../../layouts/admin/partials/PageHeader'
import { useAdmin } from '../../providers/admin/contexts'
import { ProfileForm } from './partials/ProfileForm'

export function AdminProfilePage() {
  const { profile } = useAdminOutlet()
  const { auth } = useAdmin()
  useDocumentTitle('Profil')

  return (
    <>
      <PageHeader
        title="Profil"
        action={
          <Button variant="outline" onClick={() => void auth.signOut()}>
            <UiIcon name="logout" className="-ml-0.5 size-5" />
            Keluar
          </Button>
        }
      />
      {profile !== null && <ProfileForm profile={profile} />}
    </>
  )
}
