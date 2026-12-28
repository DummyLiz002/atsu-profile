import type { LinkItem } from '../../../types/link'
import type { Profile } from '../../../types/profile'

type SampleLink = Omit<LinkItem, 'id' | 'order'>

const sampleLinks: SampleLink[] = [
  { title: 'Discord', url: 'https://discord.gg/namakamu', description: 'Ngobrol, mabar, dan info jadwal live', icon: 'discord', skin: 'skylark', background: 'lavender', visible: true },
  { title: 'WhatsApp', url: 'https://chat.whatsapp.com/namakamu', description: 'Grup kecil buat info mabar mendadak', icon: 'whatsapp', skin: 'christmas-carnival', background: 'sage', visible: true },
  { title: 'Instagram', url: 'https://instagram.com/namakamu', description: 'Foto harian dan potongan cerita', icon: 'instagram', skin: 'punk-princess', background: 'rose', visible: true },
  { title: 'Facebook', url: 'https://facebook.com/namakamu', description: 'Kabar panjang dan album foto', icon: 'facebook', skin: 'campus-youth', background: 'sky', visible: true },
  { title: 'TikTok', url: 'https://tiktok.com/@namakamu', description: 'Klip pendek dari permainan', icon: 'tiktok', skin: 'galactic-starhawk', background: 'sand', visible: true },
  { title: 'YouTube', url: 'https://youtube.com/@namakamu', description: 'Siaran ulang dan video panjang', icon: 'youtube', skin: 'p-ace', background: 'apricot', visible: true },
  { title: 'Saweria', url: 'https://saweria.co/namakamu', description: 'Kirim dukungan sambil titip pesan', icon: 'saweria', skin: 'lightborn', background: 'teal', visible: true },
  { title: 'Trakteer', url: 'https://trakteer.id/namakamu', description: 'Traktir aku segelas kopi', icon: 'trakteer', skin: 'imperial-warrior', background: 'coral', visible: false },
  { title: 'Website', url: 'https://namakamu.com', description: 'Kumpulan karya dan proyek', icon: 'website', skin: 'blade-of-kibou', background: 'azure', visible: true },
]

export const sampleProfile: Profile = {
  name: 'Nama Kamu',
  bio: 'Main Mobile Legends, nonton anime, dan kadang live sampai malam. Semua tempatku ada di sini.',
}

export const createSampleLinks = (): LinkItem[] =>
  sampleLinks.map((link, order) => ({ ...link, order, id: link.icon }))
