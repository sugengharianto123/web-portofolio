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
    'I build fast, clean, and impactful tech solutions—from software engineering to automation and AI.',
  bio: 'Information Systems graduate from Airlangga University (GPA 3.62), currently working as a Software Engineer Intern at PT Salam Pacific Indonesia Lines (SPIL). No full-time experience yet—focused on building web apps, automating workflows, and turning operational data into insight.',
  bioSecondary: '',

  location: 'Jakarta, Indonesia', // GANTI
  email: 'halo@sugeng.dev', // GANTI
  phone: '+62 812-0000-0000', // GANTI
  website: 'sugeng.dev', // GANTI (tanpa https://)
  availability: '',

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

  // ---------- Ringkasan Kondisi Saat Ini (tampil di bagian Tentang) ----------
  aboutJourney: [
    { icon: 'graduation', label: 'IS Grad, Unair (Jun 2026)', state: 'done' },
    { icon: 'briefcase', label: 'Interning at SPIL', state: 'active' },
  ],

  stats: [
    {
      icon: 'graduation',
      value: '3.62',
      label: 'GPA · Information Systems',
      detail: 'Airlangga University',
    },
    {
      icon: 'briefcase',
      badge: 'Active',
      value: '4 Internships',
      label: 'SPIL, Triutama, SIG & Unair',
      detail: 'Software Engineer Intern at SPIL',
    },
  ],

  // ---------- Fokus & Kemampuan (tampil di bagian Tentang) ----------
  // Ikon: code, workflow, chart, palette, server, sparkles
  services: [
    {
      icon: 'code',
      title: 'Web & Backend',
      description: 'End-to-end web apps with Laravel, Go, MySQL, and Docker.',
    },
    {
      icon: 'workflow',
      title: 'Automation & AI',
      description: 'Workflow automation via Django & Selenium, plus Computer Vision research.',
    },
    {
      icon: 'chart',
      title: 'Data & Support',
      description: 'Operational Power BI & Tableau dashboards and user support.',
    },
  ],

  // Poin keunggulan di bagian Tentang
  highlights: [
    'Shipped an end-to-end Laravel event platform at SPIL',
    'Built Django/Selenium automations & Power BI operational dashboards',
    'Certified BNSP Junior Web Programmer & Alibaba Cloud Associate',
  ],

  // ---------- Skills & Tech Stack ----------
  // Ikon: layers, database, wrench
  skillGroups: [
    {
      icon: 'layers',
      title: 'Apps & Backend',
      items: [
        'Laravel',
        'Vue.js',
        'Android Native',
        'Go',
        'Python',
        'Django',
        'Java',
        'Tailwind CSS',
        'JavaScript',
      ],
    },
    {
      icon: 'database',
      title: 'Data & Analytics',
      items: ['MySQL', 'Oracle', 'Power BI', 'Tableau'],
    },
    {
      icon: 'wrench',
      title: 'Infra & Tools',
      items: ['Docker', 'Git & GitHub', 'Linux', 'Alibaba Cloud', 'Figma'],
    },
  ],
  skillMeta: {
    Laravel: {
      logo: 'laravel',
      color: '#ff2d20',
      context: 'SPIL — End-to-end event platform (10+ modules & Queues)',
    },
    'Vue.js': {
      logo: 'vue',
      color: '#41b883',
      context: 'Frontend interfaces & this portfolio site',
    },
    Go: {
      logo: 'go',
      color: '#00add8',
      context: 'Backend services & university engineering projects',
    },
    Python: {
      logo: 'python',
      color: '#3776ab',
      context: 'Automation scripts, data prep & Deepfake ViT thesis',
    },
    Django: {
      logo: 'django',
      color: '#44b78b',
      context: 'PT Triutama — End-to-end automation & data processing',
    },
    Java: {
      logo: 'java',
      color: '#ea2d2e',
      context: 'Object-oriented backend & academic systems',
    },
    'Tailwind CSS': {
      logo: 'tailwind',
      color: '#06b6d4',
      context: 'SPIL — Responsive UI for event & admin dashboards',
    },
    JavaScript: {
      logo: 'javascript',
      color: '#eab308',
      context: 'Interactive web workflows & client-side logic',
    },
    MySQL: {
      logo: 'mysql',
      color: '#00758f',
      context: 'Primary relational DB across SPIL & web projects',
    },
    Oracle: {
      logo: 'oracle',
      color: '#f80000',
      context: 'Enterprise relational database & operational queries',
    },
    'Power BI': {
      logo: 'powerbi',
      color: '#e6a100',
      context: 'Semen Indonesia — Raw material & fuel inventory dashboard',
    },
    Tableau: {
      logo: 'tableau',
      color: '#e97627',
      context: 'Interactive analytics & sports data visualization',
    },
    'Android Native': {
      logo: 'android',
      color: '#3ddc84',
      context: 'Native Android mobile apps using Java & Android SDK',
    },
    Docker: {
      logo: 'docker',
      color: '#2496ed',
      context: 'SPIL — Containerized Laravel Sail dev environment',
    },
    'Git & GitHub': {
      logo: 'git',
      color: '#f05032',
      context: 'Team branching, code reviews & collaborative shipping',
    },
    Linux: {
      logo: 'linux',
      color: '#f59e0b',
      context: 'Cisco Linux Essentials — Shell, permissions & sysadmin',
    },
    'Alibaba Cloud': {
      logo: 'alibaba',
      color: '#ff6a00',
      context: 'ACA Cloud Computing Certified & Komdigi DTS',
    },
    Figma: {
      logo: 'figma',
      color: '#f24e1e',
      context: 'Digital wallet UI/UX & responsive prototyping',
    },
  },
  softSkills: [
    'Problem Solving',
    'Analytical Thinking',
    'Cross-Team Collaboration',
    'Operational Support',
    'Fast Learner',
    'Detail-Oriented',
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
