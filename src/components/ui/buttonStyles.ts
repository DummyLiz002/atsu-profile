const base =
  'inline-flex items-center justify-center gap-2 text-lg font-bold transition-[background-color,scale] duration-150 active:scale-[.98] disabled:opacity-60'

export const buttonStyles = {
  primary: `${base} bg-armor text-paper-light hover:bg-armor-dark`,
  danger: `${base} bg-danger text-paper-light hover:bg-danger-dark`,
  outline: `${base} border border-steel text-ink hover:bg-header`,
} as const
