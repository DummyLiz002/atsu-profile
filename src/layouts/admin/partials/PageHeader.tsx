import type { ReactNode } from 'react'

export function PageHeader({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <header className="flex min-h-19 items-center justify-between gap-4 px-4 tablet:mb-6 tablet:min-h-11 tablet:px-0">
      <h1 className="text-2xl font-bold">{title}</h1>
      {action}
    </header>
  )
}
