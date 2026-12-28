import { readFileSync } from 'node:fs'
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing'
import { collection, deleteDoc, doc, getDoc, getDocs, query, setDoc, updateDoc, where } from 'firebase/firestore'
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest'

const link = {
  title: 'Discord',
  url: 'https://discord.gg/contoh',
  description: 'Contoh',
  icon: 'discord',
  skin: 'skylark',
  background: 'lavender',
  visible: true,
  order: 0,
}
const profile = { name: 'Nama', bio: '' }

let environment: RulesTestEnvironment

const visitor = () => environment.unauthenticatedContext().firestore()
const signedIn = (email: string, isVerified = true) =>
  environment.authenticatedContext(`id-${email}`, { email, email_verified: isVerified }).firestore()
const stranger = () => signedIn('orang.lain@gmail.com')
const owner = () => signedIn('pemilik@gmail.com')

beforeAll(async () => {
  environment = await initializeTestEnvironment({
    projectId: 'demo-link-page',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  })
})

beforeEach(async () => {
  await environment.clearFirestore()
  await environment.withSecurityRulesDisabled(async (context) => {
    const database = context.firestore()
    await setDoc(doc(database, 'admins/pemilik@gmail.com'), {})
    await setDoc(doc(database, 'admins/pemilik.kedua@gmail.com'), {})
    await setDoc(doc(database, 'links/shown'), link)
    await setDoc(doc(database, 'links/hidden'), { ...link, visible: false })
    await setDoc(doc(database, 'profile/main'), profile)
  })
})

afterAll(() => environment.cleanup())

describe('visitors', () => {
  it('read the profile and the visible links', async () => {
    await assertSucceeds(getDoc(doc(visitor(), 'profile/main')))
    await assertSucceeds(getDocs(query(collection(visitor(), 'links'), where('visible', '==', true))))
  })

  it('cannot see hidden links', async () => {
    await assertFails(getDoc(doc(visitor(), 'links/hidden')))
    await assertFails(getDocs(collection(visitor(), 'links')))
  })

  it('cannot change anything', async () => {
    await assertFails(setDoc(doc(visitor(), 'links/new'), link))
    await assertFails(updateDoc(doc(visitor(), 'links/shown'), { url: 'https://jahat.com' }))
    await assertFails(deleteDoc(doc(visitor(), 'links/shown')))
    await assertFails(setDoc(doc(visitor(), 'profile/main'), profile))
  })
})

describe('someone else who signed in', () => {
  it('cannot change links or make themselves an owner', async () => {
    await assertFails(setDoc(doc(stranger(), 'links/new'), link))
    await assertFails(setDoc(doc(stranger(), 'profile/main'), profile))
    await assertFails(setDoc(doc(stranger(), 'admins/orang.lain@gmail.com'), {}))
    await assertFails(getDoc(doc(stranger(), 'links/hidden')))
  })

  it('may only ask about their own access', async () => {
    await assertSucceeds(getDoc(doc(stranger(), 'admins/orang.lain@gmail.com')))
    await assertFails(getDoc(doc(stranger(), 'admins/pemilik@gmail.com')))
  })

  it('cannot pose as an owner with an address that is not verified', async () => {
    const impostor = signedIn('pemilik@gmail.com', false)
    await assertFails(setDoc(doc(impostor, 'links/new'), link))
    await assertFails(getDoc(doc(impostor, 'links/hidden')))
    await assertFails(getDoc(doc(impostor, 'admins/pemilik@gmail.com')))
  })

  it('has no access when the account has no address', async () => {
    const nameless = environment.authenticatedContext('pemilik@gmail.com').firestore()
    await assertFails(setDoc(doc(nameless, 'links/new'), link))
  })
})

describe('the owner', () => {
  it('manages links and the profile', async () => {
    await assertSucceeds(getDocs(collection(owner(), 'links')))
    await assertSucceeds(setDoc(doc(owner(), 'links/new'), link))
    await assertSucceeds(updateDoc(doc(owner(), 'links/shown'), { visible: false, order: 3 }))
    await assertSucceeds(deleteDoc(doc(owner(), 'links/hidden')))
    await assertSucceeds(setDoc(doc(owner(), 'profile/main'), { name: 'Baru', bio: 'Halo' }))
  })

  it('can be more than one address, in any letter case', async () => {
    await assertSucceeds(setDoc(doc(signedIn('pemilik.kedua@gmail.com'), 'links/new'), link))
    await assertSucceeds(setDoc(doc(signedIn('Pemilik@Gmail.com'), 'links/other'), link))
  })

  it.each([
    ['a script address', { url: 'javascript:alert(1)' }],
    ['an empty title', { title: '' }],
    ['a title that is too long', { title: 'x'.repeat(25) }],
    ['a wrong type', { visible: 'ya' }],
    ['an unknown field', { extra: 1 }],
  ])('cannot save %s', async (_name, change) => {
    await assertFails(setDoc(doc(owner(), 'links/new'), { ...link, ...change }))
  })
})
