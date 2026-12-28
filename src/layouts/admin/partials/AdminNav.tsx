import avatar from '../../../assets/characters/avatar.webp'
import { AdminNavItem } from './AdminNavItem'

/** One menu for every screen: bottom bar on phones, rail on tablets, sidebar on desktops. */
export function AdminNav({ name }: { name: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 bg-ink pb-[env(safe-area-inset-bottom)] tablet:inset-y-0 tablet:right-auto tablet:w-24 tablet:px-2 tablet:py-7 desktop:w-54 desktop:px-3">
      <div className="mb-7 hidden items-center gap-3 px-3 desktop:flex">
        <img src={avatar} alt="" className="size-9 rounded-full bg-night-text" />
        <p className="truncate text-lg font-bold text-white">{name}</p>
      </div>
      <nav aria-label="Menu admin">
        <ul className="grid grid-cols-3 px-2 tablet:grid-cols-1 tablet:gap-2 tablet:px-0 desktop:gap-1">
          <AdminNavItem to="/admin" icon="links" label="Link" />
          <AdminNavItem to="/admin/profil" icon="profile" label="Profil" />
          <AdminNavItem to="/" icon="external" label="Lihat halaman" shortLabel="Halaman" opensNewTab />
        </ul>
      </nav>
    </div>
  )
}
