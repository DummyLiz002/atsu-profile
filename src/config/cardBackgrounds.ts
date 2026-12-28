export const cardBackgrounds = [
  { id: 'lavender', label: 'Lavender', color: '#a89ed9' },
  { id: 'sage', label: 'Hijau', color: '#8cc099' },
  { id: 'rose', label: 'Merah muda', color: '#d196ba' },
  { id: 'sky', label: 'Biru', color: '#89ade1' },
  { id: 'sand', label: 'Emas', color: '#ceb577' },
  { id: 'apricot', label: 'Jingga', color: '#dea280' },
  { id: 'teal', label: 'Toska', color: '#72c1c0' },
  { id: 'coral', label: 'Merah', color: '#db9595' },
  { id: 'azure', label: 'Biru laut', color: '#77b8d5' },
] as const

export type CardBackgroundId = (typeof cardBackgrounds)[number]['id']

export const isCardBackgroundId = (value: unknown): value is CardBackgroundId =>
  cardBackgrounds.some((background) => background.id === value)

export const cardBackgroundColor = (id: CardBackgroundId): string =>
  cardBackgrounds.find((background) => background.id === id)?.color ?? cardBackgrounds[0].color
