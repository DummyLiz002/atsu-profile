import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore'
import { firestore } from '../firebase/firestore'
import { paths } from '../firebase/config'
import { byOrder, isLink, parseLink, parseProfile } from './parse'
import type { AdminContentStore } from './types'

const linksRef = collection(firestore, paths.links)
const profileRef = doc(firestore, paths.profile)
const linkRef = (id: string) => doc(firestore, paths.links, id)

async function nextOrder(): Promise<number> {
  const last = await getDocs(query(linksRef, orderBy('order', 'desc'), limit(1)))
  const order: unknown = last.docs[0]?.data().order
  return typeof order === 'number' ? order + 1 : 0
}

export const firestoreAdminContent: AdminContentStore = {
  subscribeLinks(onChange, onError) {
    return onSnapshot(
      linksRef,
      (snapshot) =>
        onChange(
          snapshot.docs
            .map((entry) => parseLink(entry.id, entry.data()))
            .filter(isLink)
            .sort(byOrder),
        ),
      onError,
    )
  },

  async createLink(draft) {
    await addDoc(linksRef, { ...draft, visible: true, order: await nextOrder() })
  },

  async updateLink(id, draft) {
    await updateDoc(linkRef(id), { ...draft })
  },

  async setLinkVisible(id, visible) {
    await updateDoc(linkRef(id), { visible })
  },

  async removeLink(id) {
    await deleteDoc(linkRef(id))
  },

  async reorderLinks(ids) {
    const batch = writeBatch(firestore)
    ids.forEach((id, order) => batch.update(linkRef(id), { order }))
    await batch.commit()
  },

  subscribeProfile(onChange, onError) {
    return onSnapshot(profileRef, (snapshot) => onChange(parseProfile(snapshot.data())), onError)
  },

  async saveProfile(profile) {
    await setDoc(profileRef, { ...profile })
  },
}
