import { captionVeil } from '../../../components/link-card/captionVeil'
import { LinkCardArt } from '../../../components/link-card/LinkCardArt'
import { titleSize } from '../../../components/link-card/titleSize'
import { useMediaQuery } from '../../../hooks/useMediaQuery'
import type { LinkDraft } from '../../../types/link'

const fullTitleSize = 36

/** The card exactly as visitors will see it. On phones only the picture fits. */
export function LinkCardPreview({ draft }: { draft: LinkDraft }) {
  const isWide = useMediaQuery('(min-width: 43.75rem)')

  return (
    <div
      className="relative isolate overflow-hidden rounded-md [--card-shade:21.4rem] tablet:row-span-4 tablet:min-h-107"
      aria-hidden="true"
    >
      <LinkCardArt skin={draft.skin} background={draft.background} shaded={isWide} />
      {isWide && (
        <div className={`absolute inset-x-0 bottom-0 p-7 ${captionVeil}`}>
          <p
            className="font-display leading-[1.12] font-semibold text-balance"
            style={{ fontSize: titleSize(draft.title, fullTitleSize) }}
          >
            {draft.title}
          </p>
          <p className="mt-3 line-clamp-2 text-ink-soft">{draft.description}</p>
          <p className="mt-3.5 grid h-12 place-items-center rounded-md bg-armor px-4 text-lg font-bold text-paper-light">
            <span className="max-w-full truncate">Buka {draft.title}</span>
          </p>
        </div>
      )}
    </div>
  )
}
