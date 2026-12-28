export type SceneName = 'desktop' | 'tablet' | 'mobile'

export interface BambooPart {
  part: string
  d: string
  /** The point this piece grows from, in drawing units. */
  origin: number[]
}

export interface BambooGroup {
  kind: string
  parts: BambooPart[]
}

export interface BambooSceneData {
  width: number
  height: number
  groups: BambooGroup[]
}

const loaders: Record<SceneName, () => Promise<{ default: BambooSceneData }>> = {
  desktop: () => import('../../assets/ornaments/desktop.json'),
  tablet: () => import('../../assets/ornaments/tablet.json'),
  mobile: () => import('../../assets/ornaments/mobile.json'),
}

export const loadBambooScene = async (name: SceneName): Promise<BambooSceneData> => (await loaders[name]()).default

/** Stalks that stand up grow upwards; the ones hanging across a corner grow along their length. */
export function growsUpwards({ parts }: BambooGroup): boolean {
  const segments = parts.filter((part) => part.part === 'segment')
  const [first, last] = [segments[0], segments[segments.length - 1]]
  if (first === undefined || last === undefined) return false
  return Math.abs(last.origin[1] - first.origin[1]) > Math.abs(last.origin[0] - first.origin[0])
}
