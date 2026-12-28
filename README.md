# Link Page

Halaman link pribadi bertema Fanny, dengan dashboard admin untuk mengatur isinya.

React, TypeScript, Tailwind, Firebase (Authentication, Firestore, Hosting), GSAP, dan Motion.

## Coba di komputer

```powershell
npm install
```

```powershell
npm run dev
```

- Halaman publik: http://localhost:5173
- Admin: http://localhost:5173/admin

Selama Firebase belum dipasang, situs memakai **data contoh** yang hanya tersimpan di browser ini, dan admin terbuka tanpa login.

## Pasang Firebase

1. Buka https://console.firebase.google.com, lalu buat proyek baru.
2. **Authentication** > Get started > Sign-in method > aktifkan **Google**. Lalu di Settings > Authorized domains, tambahkan `localhost` supaya login juga jalan di komputermu.
3. **Firestore Database** > Create database > pilih lokasi `asia-southeast2` (Jakarta, sama dengan `firebase.json`; tidak bisa diganti nanti) > mode **production**.
4. **Project settings** > Your apps > tambah aplikasi **Web**. Firebase menampilkan `firebaseConfig`.
5. Salin `.env.example` menjadi `.env.local`, lalu isi empat nilainya dari `firebaseConfig`.
6. Masuk ke Firebase dari terminal dan pilih proyek tadi:

   ```powershell
   npx firebase login
   ```

   ```powershell
   npx firebase use --add
   ```

7. Pasang aturan keamanan Firestore:

   ```powershell
   npx firebase deploy --only firestore:rules
   ```

8. Daftarkan Gmail yang boleh masuk. Di Firestore Database, buat koleksi `admins`, lalu tambah satu dokumen untuk tiap Gmail. **Document ID** diisi alamatnya dengan huruf kecil semua, misalnya `namakamu@gmail.com`. Isi dokumennya boleh kosong.
9. Jalankan `npm run dev`, buka `/admin`, lalu masuk dengan salah satu Gmail tadi. Isi nama dan bio di menu **Profil**, lalu tambahkan link.

Hanya Gmail yang terdaftar di `admins` yang bisa mengubah isi. Menambah atau mencabut akses cukup dengan menambah atau menghapus dokumennya di Firebase Console. Koleksi itu tidak bisa ditulis dari website, jadi orang lain tidak bisa mendaftarkan dirinya sendiri.

## Terbitkan

```powershell
npm run deploy
```

Perintah ini membuat versi jadi, lalu mengunggahnya ke Firebase Hosting beserta aturan keamanannya. Kalau nanti memakai domain sendiri, daftarkan domain itu di Authentication > Settings > Authorized domains supaya login tetap jalan.

## Susunan kode

```
src/
  app/          rute dan halaman error
  pages/        satu folder per halaman
    public/       halaman yang dilihat pengunjung
    login/        halaman masuk
    admin-links/  tabel link dan modal ubah/tambah
    admin-profile/  nama dan bio
  layouts/      kerangka admin (menu)
  components/   komponen yang dipakai lebih dari satu halaman
  providers/    sesi login untuk halaman admin
  services/     satu-satunya tempat yang bicara dengan Firebase
  config/       daftar skin, latar, ikon, dan batas panjang teks
  lib/          fungsi kecil tanpa tampilan
```

Di dalam folder halaman:

- `NamaPage.tsx` hanya menyusun bagian-bagiannya.
- `partials/` berisi komponen khusus halaman itu.
- `hooks/` berisi logika dan animasinya.
- `lib/` berisi perhitungan murni, misalnya tata letak panggung.

### Yang sering diubah

| Ingin mengubah | Berkas |
| --- | --- |
| Warna dan huruf | `src/index.css` |
| Pilihan skin | `src/config/skins.ts` dan `src/assets/characters/` |
| Pilihan warna latar | `src/config/cardBackgrounds.ts` |
| Pilihan ikon | `src/config/linkIcons.ts` dan `src/components/icons/iconPaths.ts` |
| Batas panjang teks | `src/config/limits.ts` **dan** `firestore.rules` |
| Animasi pembuka | `src/pages/public/hooks/useSceneOpening.ts` dan `useContentOpening.ts` |

## Pemeriksaan

| Perintah | Isi |
| --- | --- |
| `npm run lint` | Aturan penulisan kode |
| `npm test` | Tata letak semua ukuran layar, alamat link, urutan |
| `npm run test:rules` | Aturan keamanan Firestore (butuh Java 21 ke atas) |
| `npx vite --mode demo` | Tampilan dengan data contoh, walau `.env.local` sudah diisi |
| `npm run emulators` lalu `npm run dev:emulator` | Seluruh situs dengan Firebase lokal, tanpa proyek sungguhan |

Sumber gambar karakter ada di [design/SUMBER-GAMBAR.md](design/SUMBER-GAMBAR.md).
