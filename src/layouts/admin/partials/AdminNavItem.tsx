import { motion } from 'motion/react'
import { NavLink } from 'react-router'
import { UiIcon } from '../../../components/icons/Icon'
import type { uiIconPaths } from '../../../components/icons/iconPaths'

interface AdminNavItemProps {
  to: string
  icon: keyof typeof uiIconPaths
  label: string
  /** Used on the narrow tablet rail. */
  shortLabel?: string
  opensNewTab?: boolean
}

export function AdminNavItem({ to, icon, label, shortLabel = label, opensNewTab = false }: AdminNavItemProps) {
  return (
    <li>
      <NavLink
        to={to}
        end
        target={opensNewTab ? '_blank' : undefined}
        className={({ isActive }) =>
          `relative flex h-17 flex-col items-center justify-center gap-1 rounded-sm transition-colors focus-visible:outline-paper-light tablet:h-18 desktop:h-10 desktop:flex-row desktop:justify-start desktop:gap-3 desktop:px-3 desktop:text-lg ${
            isActive ? 'font-bold text-white' : 'text-night-text hover:text-white'
          }`
        }
      >
        {({ isActive }) => (
          <>
            {isActive && (
              <motion.span
                layoutId="admin-nav-active"
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                className="absolute inset-0 hidden rounded-sm bg-night-raised tablet:block"
              />
            )}
            <UiIcon name={icon} className="relative size-6" />
            <span className="relative tablet:hidden desktop:inline">{label}</span>
            <span className="relative hidden tablet:inline desktop:hidden">{shortLabel}</span>
          </>
        )}
      </NavLink>
    </li>
  )
}
