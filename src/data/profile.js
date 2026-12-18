// ============================================================
//  DATA PORTOFOLIO & RESUME
//  Edit file ini untuk mengganti seluruh isi website.
//  Semua bagian (hero, proyek, pengalaman, resume, dll.)
//  membaca data dari sini.
//  Tanda "GANTI" menandai data contoh yang perlu diganti.
// ============================================================

export const profile = {
  // ---------- Identitas ----------
  name: 'Sugeng', // GANTI dengan nama Anda
  initials: 'S', // Inisial untuk avatar jika belum ada foto
  role: 'Software Engineer, AI Manager & Problem Solver', // GANTI dengan profesi Anda
  // Teks yang berganti-ganti di bagian hero:
  roles: ['Software Engineer', 'Problem Solver', 'AI Manager'],

  tagline:
    'Saya merancang solusi teknologi yang cepat, rapi, dan berdampak, mulai dari software engineering hingga pemanfaatan AI.',
  bio: 'Web developer yang berfokus pada pembuatan website dan aplikasi web yang bersih, cepat, dan mudah digunakan. Terbiasa menangani proses dari riset, desain, pengembangan, hingga deployment.',
  bioSecondary:
    'Saya percaya website yang baik bukan hanya terlihat menarik, tetapi juga mudah diakses dan mampu membantu tujuan bisnis. Saya senang mengubah masalah yang rumit menjadi solusi yang sederhana dan terukur.',

  location: 'Jakarta, Indonesia', // GANTI
  email: 'halo@sugeng.dev', // GANTI
  phone: '+62 812-0000-0000', // GANTI
  website: 'sugeng.dev', // GANTI (tanpa https://)
  availability: 'Tersedia untuk proyek freelance & kolaborasi',

  // Foto profil (opsional). Taruh file di folder public/, contoh: '/avatar.jpg'
  // Selama kosong, website akan menampilkan avatar inisial.
  avatar: '',

  // File PDF resume (opsional). Jika diisi, tombol "Unduh PDF" akan
  // mengunduh file ini. Contoh: '/cv-sugeng.pdf' (taruh di folder public/).
  // Jika kosong, tombol akan membuka dialog cetak browser (Save as PDF).
  cvFile: '',

  // ---------- Media Sosial ----------
  // Ikon yang tersedia: github, linkedin, instagram, x
  socials: [
    { label: 'GitHub', icon: 'github', url: 'https://github.com/username' }, // GANTI
    { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/username' }, // GANTI
    { label: 'Instagram', icon: 'instagram', url: 'https://instagram.com/username' }, // GANTI
  ],

  // ---------- Statistik (tampil di bagian Tentang) ----------
  stats: [
    { value: '3+', label: 'Tahun pengalaman' },
    { value: '24', label: 'Proyek selesai' },
    { value: '12', label: 'Klien puas' },
  ],

  // ---------- Layanan ----------
  // Ikon: code, palette, server
  services: [
    {
      icon: 'code',
      title: 'Web Development',
      description:
        'Website company profile, landing page, hingga aplikasi web custom dengan Vue.js dan stack modern.',
    },
    {
      icon: 'palette',
      title: 'UI/UX Design',
      description:
        'Merancang antarmuka yang intuitif dan konsisten, dari wireframe hingga prototype interaktif di Figma.',
    },
    {
      icon: 'server',
      title: 'Backend & API',
      description:
        'Pengembangan REST API, manajemen basis data, dan integrasi layanan pihak ketiga.',
    },
  ],

  // Poin keunggulan di bagian Tentang
  highlights: [
    'Fokus pada performa, aksesibilitas, dan SEO',
    'Kode yang bersih, modular, dan mudah dirawat',
    'Komunikasi jelas dan tepat waktu',
  ],

  // ---------- Keahlian ----------
  // Ikon: layers, database, wrench
  skillGroups: [
    {
      icon: 'layers',
      title: 'Frontend',
      items: ['Vue.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3 / SCSS', 'Vite'],
    },
    {
      icon: 'database',
      title: 'Backend',
      items: ['Node.js', 'Express.js', 'REST API', 'PostgreSQL', 'MySQL', 'Supabase'],
    },
    {
      icon: 'wrench',
      title: 'Tools & Design',
      items: ['Git & GitHub', 'Figma', 'Tailwind CSS', 'Docker', 'Vercel & Netlify', 'VS Code'],
    },
  ],
  softSkills: [
    'Problem Solving',
    'Komunikasi',
    'Manajemen Waktu',
    'Kolaborasi Tim',
    'Detail-oriented',
    'Cepat Belajar',
  ],

  // ---------- Proyek ----------
  // accent: indigo | emerald | amber | sky
  projects: [
    {
      title: 'NusaCommerce',
      category: 'E-Commerce Platform',
      year: '2025',
      accent: 'indigo',
      description:
        'Platform toko online dengan katalog produk, keranjang belanja, integrasi pembayaran, dan dashboard admin untuk mengelola pesanan.',
      highlights: [
        'Pencarian & filter produk secara real-time',
        'Alur checkout yang ringkas dan responsif',
        'Dashboard admin dengan laporan penjualan',
      ],
      tags: ['Vue 3', 'Pinia', 'Node.js', 'PostgreSQL'],
      demo: 'https://contoh.com/nusacommerce', // GANTI
      repo: 'https://github.com/username/nusacommerce', // GANTI
    },
    {
      title: 'FinTrack',
      category: 'Personal Finance Dashboard',
      year: '2024',
      accent: 'emerald',
      description:
        'Dashboard pencatatan keuangan pribadi dengan visualisasi cashflow, anggaran bulanan, dan target tabungan.',
      highlights: [
        'Grafik pemasukan & pengeluaran interaktif',
        'Kategori transaksi yang bisa dikustomisasi',
        'Target tabungan dengan progress tracking',
      ],
      tags: ['Vue 3', 'Chart.js', 'Supabase', 'Tailwind CSS'],
      demo: 'https://contoh.com/fintrack', // GANTI
      repo: 'https://github.com/username/fintrack', // GANTI
    },
    {
      title: 'KosKu',
      category: 'Boarding House Management',
      year: '2024',
      accent: 'amber',
      description:
        'Aplikasi manajemen rumah kos untuk mencatat penghuni, tagihan bulanan, dan laporan pembayaran secara otomatis.',
      highlights: [
        'Manajemen data penghuni & kamar',
        'Pembuatan tagihan otomatis tiap bulan',
        'Riwayat pembayaran yang mudah dicari',
      ],
      tags: ['Vue 3', 'Express.js', 'MySQL', 'REST API'],
      demo: 'https://contoh.com/kosku', // GANTI
      repo: 'https://github.com/username/kosku', // GANTI
    },
    {
      title: 'Ruang Belajar',
      category: 'Learning Management System',
      year: '2023',
      accent: 'sky',
      description:
        'Platform kursus online sederhana dengan materi berbasis video, kuis, dan pelacakan progres belajar siswa.',
      highlights: [
        'Materi kursus terstruktur per modul',
        'Kuis interaktif dengan penilaian otomatis',
        'Progress belajar siswa yang transparan',
      ],
      tags: ['Vue 3', 'Vite', 'Firebase', 'Tailwind CSS'],
      demo: 'https://contoh.com/ruang-belajar', // GANTI
      repo: 'https://github.com/username/ruang-belajar', // GANTI
    },
  ],

  // ---------- Pengalaman Kerja ----------
  experiences: [
    {
      role: 'Freelance Web Developer',
      company: 'Remote / Mandiri', // GANTI
      period: '2023 - Sekarang',
      location: 'Remote',
      description:
        'Membantu bisnis dan personal brand membangun website yang cepat, responsif, dan mudah dikelola.',
      achievements: [
        'Membangun 15+ website company profile, landing page, dan toko online.',
        'Meningkatkan skor performa Lighthouse rata-rata di atas 90.',
        'Berkolaborasi langsung dengan klien dari konsep hingga launch.',
      ],
      tech: ['Vue 3', 'Nuxt', 'Node.js', 'Tailwind CSS'],
    },
    {
      role: 'Frontend Developer',
      company: 'PT Teknologi Contoh', // GANTI
      period: '2021 - 2023',
      location: 'Jakarta, Indonesia',
      description:
        'Mengembangkan antarmuka aplikasi web internal dan memastikan pengalaman pengguna yang konsisten.',
      achievements: [
        'Membangun komponen UI reusable yang mempercepat pengembangan 30%.',
        'Mengintegrasikan REST API dan mengoptimalkan waktu muat halaman.',
        'Bekerja dalam tim agile bersama desainer, backend, dan QA.',
      ],
      tech: ['Vue.js', 'JavaScript', 'SCSS', 'REST API'],
    },
    {
      role: 'Web Developer Intern',
      company: 'Studio Kreatif Contoh', // GANTI
      period: '2020 - 2021',
      location: 'Bandung, Indonesia',
      description:
        'Membantu pembuatan website untuk klien UMKM dan belajar praktik pengembangan web modern.',
      achievements: [
        'Membuat landing page responsif dan mudah dikelola.',
        'Melakukan testing lintas browser dan perbaikan bug.',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
    },
  ],

  // ---------- Pendidikan ----------
  education: [
    {
      degree: 'S1 Teknik Informatika',
      school: 'Universitas Contoh', // GANTI
      period: '2017 - 2021',
      location: 'Bandung, Indonesia',
      description: 'Fokus pada pengembangan web dan rekayasa perangkat lunak.',
      gpa: 'IPK 3.70 / 4.00', // GANTI
    },
  ],

  // ---------- Sertifikasi ----------
  certifications: [
    { name: 'Vue.js Certified Developer', issuer: 'Vue School', year: '2024' },
    { name: 'Google UX Design Professional Certificate', issuer: 'Coursera', year: '2023' },
    { name: 'Belajar Membuat Front-End Web untuk Pemula', issuer: 'Dicoding', year: '2022' },
  ],

  // ---------- Bahasa ----------
  languages: [
    { name: 'Bahasa Indonesia', level: 'Native' },
    { name: 'English', level: 'Professional Working Proficiency' },
  ],
}
