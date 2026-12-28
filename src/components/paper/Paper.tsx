import grain from '../../assets/textures/paper-grain.svg'

/** The pale, slightly grainy paper behind the public pages. */
export function Paper() {
  return (
    <div
      className="absolute inset-0 bg-paper"
      style={{ backgroundImage: `url("${grain}"), linear-gradient(rgb(42 29 62 / 0), rgb(42 29 62 / .08))` }}
      aria-hidden="true"
    />
  )
}
