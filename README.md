# Web Portofolio — Sugeng Harianto

Website portofolio pribadi berbasis **Vue 3 + Vite** (SPA statis, tema terang/gelap, responsif). Semua konten portofolio dikelola terpusat di [src/data/profile.js](src/data/profile.js).

---

## Fitur

- **Section Portofolio Lengkap**: Hero, About, Skills (interactive orbital view), Projects, Experience & Education, dan Contact.
- **Mode Terang & Gelap**: Otomatis mengikuti preferensi sistem, bisa diganti manual, dan tersimpan di `localStorage`.
- **Responsif**: Tampilan desktop, tablet, dan mobile dengan dukungan `prefers-reduced-motion`.
- **100% Frontend / Statis**: Tidak membutuhkan backend atau database; kontak terhubung langsung ke `mailto:` dan WhatsApp (`wa.me`).
- **Siap Deploy**: Workflow GitHub Actions ke GitHub Pages (`.github/workflows/deploy.yml`), serta fallback untuk Vercel (`vercel.json`) dan Netlify (`public/_redirects`).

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
│   └── postbuild.mjs        # siapkan 404.html dan .nojekyll untuk GitHub Pages
├── src/
│   ├── assets/styles/
│   │   └── main.css         # design system: warna, font, tombol, animasi
│   ├── components/          # navbar, footer, hero, about, skills, projects, dll.
│   ├── composables/
│   │   └── useTheme.js      # logika mode terang/gelap
│   ├── data/
│   │   └── profile.js       # konten portofolio (profil, proyek, pengalaman, dll.)
│   ├── directives/
│   │   └── reveal.js        # animasi muncul saat scroll (v-reveal)
│   ├── router/
│   │   └── index.js         # rute "/" + fallback
│   ├── utils/
│   │   └── asset.js         # helper URL aset mengikuti base path
│   ├── views/
│   │   └── HomeView.vue     # halaman utama portofolio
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

### 4. Kontak

Tombol kontak mengarah ke `mailto:` dan WhatsApp (`wa.me`) berdasarkan data di `src/data/profile.js`, jadi tidak membutuhkan server/backend.

## Deploy

### Vercel

Import repositori di Vercel. Pengaturan terdeteksi otomatis (Vite): build command `npm run build`, output `dist`. File `vercel.json` sudah mengatur fallback rute SPA.

### Netlify

Import repositori di Netlify dengan pengaturan: build command `npm run build`, publish directory `dist`. File `public/_redirects` sudah menangani fallback SPA.

### GitHub Pages (gratis)

Aplikasi ini murni frontend/statis, jadi bisa dihosting gratis di GitHub Pages tanpa server (untuk repositori publik).

1. Pastikan repositori GitHub bersifat **Public** dan perubahan terbaru sudah di-push ke branch `master` atau `main`.
2. Buka **Settings > Pages**, pada bagian **Build and deployment** pilih **Source: GitHub Actions**.
3. Setiap kali ada push ke `master`/`main`, workflow `.github/workflows/deploy.yml` otomatis melakukan build dengan Node.js 22 dan deploy ke https://sugengharianto123.github.io/web-portofolio/.
4. Base path mengikuti repositori secara otomatis lewat `VITE_BASE` (dari `actions/configure-pages@v5`), jadi tidak perlu edit `vite.config.js`.

Detail teknis yang sudah disiapkan:

- `scripts/postbuild.mjs` menyalin `dist/index.html` ke `dist/404.html` sebagai fallback rute SPA dan menambahkan `.nojekyll`.
- Semua tautan, ikon, serta aset di folder `public/` memakai base path (`assetUrl` di `src/utils/asset.js`), sehingga tetap benar walau diletakkan di subfolder repositori.
- Jika ingin build lokal dengan nama repositori lain: `VITE_BASE=/nama-repo/ npm run build`, lalu `npm run preview`.
- Jika memakai domain kustom atau repositori `username.github.io`, `configure-pages` akan memberi base path yang sesuai (`/` untuk user site).

## Catatan Pengembangan

- Direktif `v-reveal` (contoh: `v-reveal="120"`) memberi animasi muncul dengan jeda 120ms. Bisa dipakai di elemen mana pun.
- Tema disimpan di `localStorage` dengan key `portfolio-theme`. Script kecil di `index.html` menerapkan tema sebelum halaman dirender agar tidak berkedip.
- `.env` tidak diperlukan untuk project ini.
