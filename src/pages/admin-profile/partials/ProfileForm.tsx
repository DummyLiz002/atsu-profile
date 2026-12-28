import type { FormEvent } from 'react'
import { Button } from '../../../components/ui/Button'
import { TextArea } from '../../../components/ui/TextArea'
import { TextField } from '../../../components/ui/TextField'
import { limits } from '../../../config/limits'
import type { Profile } from '../../../types/profile'
import { useProfileForm } from '../hooks/useProfileForm'

const saveLabels = { idle: 'Simpan', failed: 'Simpan', saving: 'Menyimpan', saved: 'Tersimpan' } as const

export function ProfileForm({ profile }: { profile: Profile }) {
  const { draft, status, nameError, set, save } = useProfileForm(profile)

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    void save()
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-5 bg-paper-light p-4 tablet:max-w-160 tablet:rounded-lg tablet:p-6"
    >
      <TextField
        label="Nama"
        value={draft.name}
        error={nameError}
        maxLength={limits.name}
        autoComplete="off"
        onChange={(name) => set('name', name)}
      />
      <TextArea label="Bio" value={draft.bio} maxLength={limits.bio} onChange={(bio) => set('bio', bio)} />
      {status === 'failed' && (
        <p role="alert" className="text-danger">
          Belum tersimpan. Coba lagi.
        </p>
      )}
      <Button type="submit" disabled={status === 'saving'} className="tablet:self-start">
        <span aria-live="polite">{saveLabels[status]}</span>
      </Button>
    </form>
  )
}
