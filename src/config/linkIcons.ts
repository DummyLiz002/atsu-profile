import { linkIconPaths } from '../components/icons/iconPaths'

export type LinkIconId = keyof typeof linkIconPaths

export interface LinkIconOption {
  id: LinkIconId
  label: string
  /** Extra words that should also find this icon in the picker. */
  keywords: string
}

export const linkIcons: readonly LinkIconOption[] = [
  { id: 'discord', label: 'Discord', keywords: 'obrolan komunitas server' },
  { id: 'whatsapp', label: 'WhatsApp', keywords: 'wa chat pesan' },
  { id: 'instagram', label: 'Kamera', keywords: 'instagram ig foto' },
  { id: 'facebook', label: 'Facebook', keywords: 'fb' },
  { id: 'tiktok', label: 'TikTok', keywords: 'klip video' },
  { id: 'youtube', label: 'Putar', keywords: 'youtube video' },
  { id: 'saweria', label: 'Dukungan', keywords: 'saweria donasi sawer' },
  { id: 'trakteer', label: 'Kopi', keywords: 'trakteer donasi cangkir' },
  { id: 'website', label: 'Bola dunia', keywords: 'website situs web' },
  { id: 'telegram', label: 'Telegram', keywords: 'chat pesan' },
  { id: 'reddit', label: 'Reddit', keywords: 'forum' },
  { id: 'snapchat', label: 'Snapchat', keywords: 'foto' },
  { id: 'paypal', label: 'PayPal', keywords: 'bayar donasi' },
  { id: 'shopify', label: 'Shopify', keywords: 'toko belanja' },
  { id: 'link', label: 'Tautan', keywords: 'link rantai' },
  { id: 'mail', label: 'Surel', keywords: 'email surat' },
  { id: 'phone', label: 'Telepon', keywords: 'telp hubungi' },
  { id: 'game', label: 'Gim', keywords: 'game main stik' },
  { id: 'music', label: 'Musik', keywords: 'lagu spotify' },
  { id: 'headphones', label: 'Headphone', keywords: 'lagu musik' },
  { id: 'podcast', label: 'Podcast', keywords: 'siniar' },
  { id: 'mic', label: 'Mikrofon', keywords: 'mic suara karaoke' },
  { id: 'stream', label: 'Siaran', keywords: 'live streaming twitch tv' },
  { id: 'movie', label: 'Film', keywords: 'video bioskop' },
  { id: 'gallery', label: 'Galeri', keywords: 'foto gambar' },
  { id: 'palette', label: 'Palet', keywords: 'seni warna portofolio' },
  { id: 'brush', label: 'Kuas', keywords: 'gambar seni' },
  { id: 'code', label: 'Kode', keywords: 'github program' },
  { id: 'article', label: 'Artikel', keywords: 'blog tulisan' },
  { id: 'book', label: 'Buku', keywords: 'baca novel komik' },
  { id: 'school', label: 'Sekolah', keywords: 'kuliah belajar' },
  { id: 'work', label: 'Kerja', keywords: 'bisnis linkedin' },
  { id: 'shop', label: 'Belanja', keywords: 'toko shopee tokopedia' },
  { id: 'gift', label: 'Hadiah', keywords: 'kado' },
  { id: 'event', label: 'Acara', keywords: 'kalender jadwal' },
  { id: 'location', label: 'Lokasi', keywords: 'peta alamat' },
  { id: 'people', label: 'Orang', keywords: 'grup teman' },
  { id: 'heart', label: 'Hati', keywords: 'suka favorit' },
  { id: 'star', label: 'Bintang', keywords: 'favorit' },
  { id: 'pet', label: 'Peliharaan', keywords: 'kucing anjing hewan' },
]

export const isLinkIconId = (value: unknown): value is LinkIconId =>
  typeof value === 'string' && Object.hasOwn(linkIconPaths, value)
