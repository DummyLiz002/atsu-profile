import { useEffect, useState } from 'react'
import { type BambooSceneData, loadBambooScene, type SceneName } from './sceneData'

/** Loads the drawing made for this screen shape. Null until the first one arrives. */
export function useBambooScene(name: SceneName): BambooSceneData | null {
  const [scene, setScene] = useState<BambooSceneData | null>(null)

  useEffect(() => {
    let current = true
    // The bamboo is decoration: when it cannot be loaded the page works without it.
    loadBambooScene(name).then(
      (loaded) => current && setScene(loaded),
      () => {},
    )
    return () => {
      current = false
    }
  }, [name])

  return scene
}
