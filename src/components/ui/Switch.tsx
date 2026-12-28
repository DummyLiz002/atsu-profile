interface SwitchProps {
  checked: boolean
  label: string
  onChange: (checked: boolean) => void
}

export function Switch({ checked, label, onChange }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`group relative block h-7 w-12 rounded-full border-[1.5px] transition-colors duration-200 before:absolute before:-inset-2.5 ${
        checked ? 'border-armor bg-armor' : 'border-ink-soft bg-paper-light'
      }`}
    >
      <span
        className={`absolute top-1/2 left-1 h-4.5 w-4.5 origin-center -translate-y-1/2 rounded-full transition-[translate,background-color,width] duration-250 ease-settle group-active:w-5.5 ${
          checked ? 'translate-x-5 bg-paper-light group-active:translate-x-4' : 'translate-x-0 bg-ink-soft'
        }`}
      />
    </button>
  )
}
