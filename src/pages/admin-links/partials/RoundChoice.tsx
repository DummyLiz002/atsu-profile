import type { ReactNode } from 'react'

export interface RoundOption<T extends string> {
  id: T
  label: string
}

interface RoundChoiceProps<T extends string, O extends RoundOption<T>> {
  legend: string
  name: string
  options: readonly O[]
  value: T
  onChange: (value: T) => void
  children: (option: O) => ReactNode
}

/** A row of round swatches. Radio buttons underneath, so arrow keys work. */
export function RoundChoice<T extends string, O extends RoundOption<T>>(props: RoundChoiceProps<T, O>) {
  const { legend, name, options, value, onChange, children } = props

  return (
    <fieldset className="col-span-2 min-w-0 tablet:col-span-1 tablet:col-start-2">
      <legend className="mb-2 text-ink-soft">{legend}</legend>
      <div className="flex justify-between">
        {options.map((option) => (
          <label key={option.id} title={option.label} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={option.id === value}
              onChange={() => onChange(option.id)}
              aria-label={option.label}
              className="peer absolute -inset-1 cursor-pointer opacity-0"
            />
            <span className="block size-[min(2rem,8.2vw)] overflow-hidden rounded-full outline-3 outline-offset-[3px] outline-transparent transition-[outline-color,outline-offset,scale] duration-200 ease-settle peer-checked:outline-offset-1 peer-checked:outline-armor peer-hover:scale-105 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink tablet:size-[clamp(2.25rem,4.4vw,2.75rem)]">
              {children(option)}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
