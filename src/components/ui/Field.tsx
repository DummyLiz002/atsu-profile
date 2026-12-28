import type { ReactNode } from 'react'
import { errorIdFor } from './errorId'

interface FieldProps {
  id: string
  label: string
  error?: string
  className?: string
  children: ReactNode
}

export function Field({ id, label, error, className = '', children }: FieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="self-start text-ink-soft">
        {label}
      </label>
      {children}
      {error !== undefined && (
        <p id={errorIdFor(id)} className="-mt-1 text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
