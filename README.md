# Web Portofolio & Resume

Website portofolio dan resume pribadi berbasis **Vue 3 + Vite**. Punya halaman portofolio interaktif (tema terang/gelap, responsif) dan halaman resume A4 yang siap dicetak menjadi PDF.

> Saat ini isi website masih menggunakan **data contoh** (nama, proyek, pengalaman, kontak, dll.). Semua data yang perlu diganti ditandai dengan komentar `// GANTI` di `src/data/profile.js`.

---

## Fitur

- **Halaman Portofolio**: Hero dengan teks peran berganti, Tentang, Layanan, Keahlian, Proyek, Pengalaman & Pendidikan, serta Kontak.
- **Halaman Resume** (`/resume`): Layout A4, tombol **Unduh PDF** (print-friendly, dioptimalkan muat 1 halaman).
- **Mode terang & gelap**: Otomatis mengikuti preferensi sistem, bisa diganti manual, dan tersimpan di browser.
- **Responsif**: Tampilan desktop, tablet, dan HP (termasuk menu navigasi seluler).
- **Formulir kontak tanpa backend**: Membuka aplikasi email pengunjung dengan pesan yang sudah terisi, plus tombol salin email.
- **Animasi halus**: Efek muncul saat scroll, dan otomatis dikurangi bila pengunjung mengaktifkan *prefers-reduced-motion*.
- **Siap deploy**: Sudah ada konfigurasi rewrite untuk Vercel (`vercel.json`) dan Netlify (`public/_redirects`), serta workflow GitHub Actions untuk GitHub Pages (`.github/workflows/deploy.yml`).
- **100% frontend atau statis**: Tidak ada backend, database, maupun server yang perlu dijalankan. Semua data ada di file JavaScript, dan formulir kontak bekerja lewat aplikasi email pengunjung (`mailto:`).

## Teknologi

- [Vue 3](https://vuejs.org/) (`<script setup>`)
- [Vue Router 5](https://router.vuejs.org/)
- [Vite 8](https://vite.dev/)
- [@lucide/vue](https://lucide.dev/) untuk ikon
- CSS murni dengan variabel desain (tanpa framework CSS)

## Menjalankan Project

### 1. Kebutuhan Node.js

Project ini membutuhkan **Node.js 22.18+** (disarankan Node.js 24/26 LTS).

Di mesin ini sudah dipasang Node.js lokal di `~/.local/opt/node` dengan symlink di `~/.local/bin` (`node`, `npm`, `npx`). Jika terminal lama belum mengenali perintah `npm`, jalankan:

```bash
source ~/.bashrc
# atau buka terminal baru
```

Cek versi:

```bash
node -v   # v26.x
npm -v    # 11.x
```

### 2. Install & jalankan

```bash
npm install       # sudah dijalankan sebelumnya, jalankan lagi jika perlu
npm run dev       # server pengembangan -> http://localhost:5173
```

Perintah lain:

```bash
npm run build     # build produksi ke folder dist/
npm run preview   # pratinjau hasil build -> http://localhost:4173/web-portofolio/
```

> Catatan: `npm run build` dan `npm run preview` memakai base path `/web-portofolio/` (nama folder proyek ini). Saat development (`npm run dev`), aplikasi tetap berjalan di root `http://localhost:5173/`. Untuk nama repositori lain, gunakan `VITE_BASE=/nama-repo/ npm run build`.

## Struktur Folder

```text
web-portofolio/
├── .github/
│   └── workflows/
│       └── deploy.yml       # deploy otomatis ke GitHub Pages
├── public/
│   ├── favicon.svg          # ikon tab browser
│   └── _redirects           # fallback SPA untuk Netlify
├── scripts/
│   └── postbuild.mjs        # siapkan 404.html, .nojekyll, dan resume/index.html
├── src/
│   ├── assets/styles/
│   │   └── main.css         # design system: warna, font, tombol, animasi, print
│   ├── components/          # navbar, footer, hero, about, skills, projects, dll.
│   ├── composables/
│   │   └── useTheme.js      # logika mode terang/gelap
│   ├── data/
│   │   └── profile.js       # ⭐ SEMUA KONTEN WEBSITE ADA DI SINI
│   ├── directives/
│   │   └── reveal.js        # animasi muncul saat scroll (v-reveal)
│   ├── router/
│   │   └── index.js         # rute "/" dan "/resume"
│   ├── utils/
│   │   └── asset.js         # helper URL aset mengikuti base path
│   ├── views/
│   │   ├── HomeView.vue     # halaman portofolio
│   │   └── ResumeView.vue   # halaman resume + CSS cetak PDF
│   ├── App.vue
│   └── main.js
├── index.html               # judul, meta description, Google Fonts, tema awal
├── vite.config.js
├── vercel.json
└── package.json
```

## Cara Kustomisasi

### 1. Ganti konten (paling penting)

Buka **`src/data/profile.js`**, lalu ganti data berikut:

| Bagian | Isi |
| --- | --- |
| Identitas | `name`, `initials`, `role`, `roles`, `tagline`, `bio`, `bioSecondary` |
| Kontak | `email`, `phone`, `location`, `website`, `availability` |
| Media sosial | `socials` (ikon tersedia: `github`, `linkedin`, `instagram`, `x`) |
| Statistik | `stats` (tampil di bagian Tentang) |
| Layanan | `services` (ikon: `code`, `palette`, `server`) |
| Keahlian | `skillGroups` (ikon: `layers`, `database`, `wrench`) dan `softSkills` |
| Proyek | `projects`: judul, kategori, tahun, deskripsi, `tags`, `demo`, `repo`, `accent` (`indigo`, `emerald`, `amber`, `sky`) |
| Pengalaman | `experiences`: role, perusahaan, periode, pencapaian, teknologi |
| Pendidikan | `education` |
| Sertifikasi | `certifications` |
| Bahasa | `languages` |

Jumlah item bebas ditambah/dikurangi; tampilan akan menyesuaikan otomatis.

### 2. Ganti nama di HTML & favicon

- `index.html`: ganti `<title>`, `meta description`, dan tag Open Graph (`og:title`, `og:description`).
- `public/favicon.svg`: ganti huruf/inisial atau desain ikonnya.
- `public/avatar.jpg`: opsional, taruh foto profil di folder `public/`, lalu isi `avatar: '/avatar.jpg'` di `profile.js`. Selama kosong, website menampilkan avatar inisial.

### 3. Ubah warna & font

Semua warna, radius, dan bayangan diatur lewat variabel CSS di bagian atas **`src/assets/styles/main.css`** (`:root` untuk mode terang, `[data-theme='dark']` untuk mode gelap). Font dimuat di `index.html` (Plus Jakarta Sans, Inter, JetBrains Mono).

### 4. Resume & unduh PDF

- Halaman resume ada di `/resume` dan datanya juga diambil dari `profile.js`.
- Tombol **Unduh PDF** membuka dialog cetak browser. Pilih tujuan **Save as PDF**, ukuran kertas **A4**, dan aktifkan **Background graphics** bila perlu.
- Layout cetak sudah diatur agar resume muat dalam **1 halaman A4**. Jika Anda menambah banyak pengalaman/proyek, hapus sebagian isi atau sesuaikan ukuran di blok `@media print` pada `src/views/ResumeView.vue`.
- Punya file PDF sendiri? Taruh di `public/cv-sugeng.pdf`, lalu isi `cvFile: '/cv-sugeng.pdf'` di `profile.js`. Tombol **Unduh PDF** akan langsung mengunduh file tersebut.

### 5. Formulir kontak

Formulir mengirim lewat `mailto:` ke alamat `email` di `profile.js`, jadi tidak perlu server/backend. Jika ingin penyimpanan pesan sungguhan, Anda bisa menyambungkannya ke layanan seperti Formspree, Web3Forms, atau API sendiri.

## Deploy

### Vercel

Import repositori di Vercel. Pengaturan terdeteksi otomatis (Vite): build command `npm run build`, output `dist`. File `vercel.json` sudah mengatur fallback rute SPA.

### Netlify

Import repositori di Netlify dengan pengaturan: build command `npm run build`, publish directory `dist`. File `public/_redirects` sudah menangani fallback SPA.

### GitHub Pages (gratis)

Aplikasi ini murni frontend/statis, jadi bisa dihosting gratis di GitHub Pages tanpa server.

1. Buat repositori baru di GitHub (misalnya `web-portofolio`), lalu unggah proyek ini ke branch `master` atau `main`.
2. Buka **Settings > Pages**, pada bagian **Build and deployment** pilih **Source: GitHub Actions**.
3. Setiap kali ada push ke `master`/`main`, workflow `.github/workflows/deploy.yml` otomatis melakukan build dan deploy. Website tersedia di `https://username.github.io/nama-repo/`.
4. Base path mengikuti nama repositori secara otomatis lewat `VITE_BASE` (dari langkah `configure-pages`), jadi tidak perlu edit `vite.config.js`.

Detail teknis yang sudah disiapkan:

- `scripts/postbuild.mjs` menyalin `dist/index.html` ke `dist/resume/index.html` agar halaman `/resume` bisa dibuka atau di-refresh langsung, menyalinnya ke `dist/404.html` sebagai fallback rute SPA, dan menambahkan `.nojekyll`.
- Semua tautan, ikon, serta aset di folder `public/` memakai base path (`assetUrl` di `src/utils/asset.js`), sehingga tetap benar walau diletakkan di subfolder repositori.
- Jika ingin build lokal dengan nama repositori lain: `VITE_BASE=/nama-repo/ npm run build`, lalu `npm run preview`.
- Jika memakai domain kustom atau repositori `username.github.io`, `configure-pages` akan memberi base path yang sesuai (`/` untuk user site).

## Catatan Pengembangan

- Direktif `v-reveal` (contoh: `v-reveal="120"`) memberi animasi muncul dengan jeda 120ms. Bisa dipakai di elemen mana pun.
- Tema disimpan di `localStorage` dengan key `portfolio-theme`. Script kecil di `index.html` menerapkan tema sebelum halaman dirender agar tidak berkedip.
- `.env` tidak diperlukan untuk project ini.
