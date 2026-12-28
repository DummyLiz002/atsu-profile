import bladeOfKibouFace from '../assets/characters/blade-of-kibou-face.webp'
import bladeOfKibou from '../assets/characters/blade-of-kibou.webp'
import campusYouthFace from '../assets/characters/campus-youth-face.webp'
import campusYouth from '../assets/characters/campus-youth.webp'
import christmasCarnivalFace from '../assets/characters/christmas-carnival-face.webp'
import christmasCarnival from '../assets/characters/christmas-carnival.webp'
import galacticStarhawkFace from '../assets/characters/galactic-starhawk-face.webp'
import galacticStarhawk from '../assets/characters/galactic-starhawk.webp'
import imperialWarriorFace from '../assets/characters/imperial-warrior-face.webp'
import imperialWarrior from '../assets/characters/imperial-warrior.webp'
import lightbornFace from '../assets/characters/lightborn-face.webp'
import lightborn from '../assets/characters/lightborn.webp'
import pAceFace from '../assets/characters/p-ace-face.webp'
import pAce from '../assets/characters/p-ace.webp'
import punkPrincessFace from '../assets/characters/punk-princess-face.webp'
import punkPrincess from '../assets/characters/punk-princess.webp'
import skylarkFace from '../assets/characters/skylark-face.webp'
import skylark from '../assets/characters/skylark.webp'

export const skins = [
  { id: 'skylark', label: 'Skylark', image: skylark, face: skylarkFace },
  { id: 'christmas-carnival', label: 'Christmas Carnival', image: christmasCarnival, face: christmasCarnivalFace },
  { id: 'punk-princess', label: 'Punk Princess', image: punkPrincess, face: punkPrincessFace },
  { id: 'campus-youth', label: 'Campus Youth', image: campusYouth, face: campusYouthFace },
  { id: 'galactic-starhawk', label: 'Galactic Starhawk', image: galacticStarhawk, face: galacticStarhawkFace },
  { id: 'p-ace', label: 'P.ACE', image: pAce, face: pAceFace },
  { id: 'lightborn', label: 'Lightborn', image: lightborn, face: lightbornFace },
  { id: 'imperial-warrior', label: 'Imperial Warrior', image: imperialWarrior, face: imperialWarriorFace },
  { id: 'blade-of-kibou', label: 'Blade of Kibou', image: bladeOfKibou, face: bladeOfKibouFace },
] as const

export type SkinId = (typeof skins)[number]['id']

export const isSkinId = (value: unknown): value is SkinId => skins.some((skin) => skin.id === value)

export const skinImage = (id: SkinId): string => skins.find((skin) => skin.id === id)?.image ?? skins[0].image
