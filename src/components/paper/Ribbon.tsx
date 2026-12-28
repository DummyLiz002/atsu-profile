import ribbon from '../../assets/textures/ribbon.svg'

/** The braided cable that runs along the top and bottom edge. */
export function Ribbon({ edge }: { edge: 'top' | 'bottom' }) {
  return (
    <div
      className={`absolute inset-x-0 h-4 ${edge === 'top' ? 'top-0' : 'bottom-0'}`}
      style={{ backgroundImage: `url("${ribbon}")` }}
      aria-hidden="true"
    />
  )
}
