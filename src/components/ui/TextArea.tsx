import { type TextareaHTMLAttributes, useId } from 'react'
import { errorIdFor } from './errorId'
import { Field } from './Field'
import { inputStyles } from './fieldStyles'

interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'value'> {
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
}

export function TextArea({ label, value, error, onChange, ...props }: TextAreaProps) {
  const id = useId()
  return (
    <Field id={id} label={label} error={error}>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error !== undefined}
        aria-describedby={error === undefined ? undefined : errorIdFor(id)}
        className={`${inputStyles} field-sizing-content min-h-18.5 resize-none py-3`}
        {...props}
      />
    </Field>
  )
}
