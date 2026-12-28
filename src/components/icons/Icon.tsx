import type { LinkIconId } from '../../config/linkIcons'
import { linkIconPaths, uiIconPaths } from './iconPaths'

interface IconProps {
  path: string
  className?: string
}

function Icon({ path, className = 'size-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 fill-current ${className}`} aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

export function LinkIcon({ name, className }: { name: LinkIconId; className?: string }) {
  return <Icon path={linkIconPaths[name]} className={className} />
}

export function UiIcon({ name, className }: { name: keyof typeof uiIconPaths; className?: string }) {
  return <Icon path={uiIconPaths[name]} className={className} />
}
