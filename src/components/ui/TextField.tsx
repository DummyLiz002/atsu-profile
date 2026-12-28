import { type InputHTMLAttributes, useId } from 'react'
import { errorIdFor } from './errorId'
import { Field } from './Field'
import { inputStyles } from './fieldStyles'

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
}

export function TextField({ label, value, error, onChange, className, ...props }: TextFieldProps) {
  const id = useId()
  return (
    <Field id={id} label={label} error={error} className={className}>
      <input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error !== undefined}
        aria-describedby={error === undefined ? undefined : errorIdFor(id)}
        className={`${inputStyles} h-11`}
        {...props}
      />
    </Field>
  )
}
