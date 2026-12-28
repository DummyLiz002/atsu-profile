import { TextField } from '../../../components/ui/TextField'
import { limits } from '../../../config/limits'
import type { LinkForm } from '../hooks/useLinkForm'
import { BackgroundPicker } from './BackgroundPicker'
import { IconPicker } from './IconPicker'
import { LinkCardPreview } from './LinkCardPreview'
import { SkinPicker } from './SkinPicker'

export function LinkFormFields({ form }: { form: LinkForm }) {
  const { draft, errors, set } = form

  return (
    <div className="grid grid-cols-[6.375rem_minmax(0,1fr)] gap-x-4 gap-y-3 tablet:grid-cols-[minmax(0,19.25rem)_minmax(0,28.75rem)] tablet:gap-x-6 tablet:gap-y-4">
      <LinkCardPreview draft={draft} />
      <div className="relative flex min-w-0 flex-col gap-4">
        <div className="flex gap-2">
          <IconPicker value={draft.icon} onChange={(icon) => set('icon', icon)} />
          <TextField
            label="Judul"
            value={draft.title}
            error={errors.title}
            maxLength={limits.title}
            autoComplete="off"
            className="min-w-0 flex-1"
            onChange={(title) => set('title', title)}
          />
        </div>
        <TextField
          label="Alamat link"
          value={draft.url}
          error={errors.url}
          maxLength={limits.url}
          inputMode="url"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          onChange={(url) => set('url', url)}
        />
      </div>
      <TextField
        label="Deskripsi"
        value={draft.description}
        maxLength={limits.description}
        autoComplete="off"
        className="col-span-2 tablet:col-span-1 tablet:col-start-2"
        onChange={(description) => set('description', description)}
      />
      <SkinPicker value={draft.skin} onChange={(skin) => set('skin', skin)} />
      <BackgroundPicker value={draft.background} onChange={(background) => set('background', background)} />
    </div>
  )
}
