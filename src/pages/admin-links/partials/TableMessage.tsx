import type { ReactNode } from 'react'

export function TableMessage({ tone = 'plain', children }: { tone?: 'plain' | 'error'; children: ReactNode }) {
  return (
    <p
      role={tone === 'error' ? 'alert' : undefined}
      className={`bg-paper-light px-4 py-10 text-center text-lg tablet:rounded-lg ${
        tone === 'error' ? 'text-danger' : 'text-ink-soft'
      }`}
    >
      {children}
    </p>
  )
}
