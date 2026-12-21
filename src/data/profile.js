// ============================================================
//  DATA PORTOFOLIO
//  Edit file ini untuk mengganti seluruh isi website.
//  Semua bagian (hero, proyek, pengalaman, dll.)
//  membaca data dari sini.
// ============================================================

export const profile = {
  // ---------- Identitas ----------
  name: 'Sugeng',
  fullName: 'Sugeng Harianto',
  initials: 'S', // Inisial untuk avatar jika belum ada foto
  role: 'Software Engineer, Problem Solver & AI-Augmented Developer',
  // Teks yang berganti-ganti di bagian hero:
  roles: ['Software Engineer', 'Problem Solver', 'AI-Augmented Developer'],

  tagline:
    'I build fast, clean, and practical tech solutions—combining software engineering, automation, and AI-assisted workflows.',
  bio: 'Information Systems graduate from Universitas Airlangga (GPA 3.62), currently interning as a Software Engineer at PT Salam Pacific Indonesia Lines (SPIL). I build web applications, automate operational workflows, and turn data into clear dashboards—combining solid fundamentals with AI-assisted development.',
  bioSecondary: '',

  location: 'Surabaya, Indonesia',
  address: 'Simowau Indah Blok E no.38',
  email: 'sugengharianto168@gmail.com',
  phone: '+62 812-3434-4246',
  whatsappNumber: '6281234344246',
  website: '',
  availability: '',

  // Foto profil (opsional). Taruh file di folder public/, contoh: '/avatar.jpg'
  // Selama kosong, website akan menampilkan avatar inisial.
  avatar: '/sugeng-photo.jpg',

  // ---------- Media Sosial ----------
  // Ikon yang tersedia: github, linkedin, instagram, x
  socials: [
    { label: 'GitHub', icon: 'github', url: 'https://github.com/sugengharianto123' },
    { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/sugeng-harianto-96013524b/' },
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
      context: 'Backend fundamentals & REST API coursework practice',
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
      context: 'Object-oriented programming & Android coursework logic',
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
      context: 'Relational database querying & enterprise SQL fundamentals',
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
      context: 'Android app coursework using Java & Android Studio',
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
  // accent: indigo | sky | violet | emerald | amber
  // groups: 'Internship' | 'AI & Data' | 'Web & UI'
  // access: 'nda' | 'academic' | 'personal' | 'design'
  projects: [
    {
      title: 'Event Management System',
      category: 'PT SPIL · Web Platform',
      groups: ['Internship'],
      featured: true,
      access: 'nda',
      year: '2026',
      accent: 'indigo',
      scope: 'Internal company system · Code & screenshots confidential (NDA)',
      description:
        'Full-featured event management platform built with Laravel 13, Tailwind CSS, and MySQL covering 10+ core modules for scheduling, ticketing, self-service presensi, and certification.',
      highlights: [
        'Camera-based QR self check-in & bank transfer payment verification',
        'Dynamic PDF certificate generation with live preview & Laravel Queues emails',
        'Analytics dashboard, real-time quota alerts & one-click CSV exports',
      ],
      tags: ['Laravel 13', 'Tailwind CSS', 'MySQL 8', 'Docker'],
      demo: '',
      repo: '',
    },
    {
      title: 'Service Time Depo',
      category: 'PT SPIL · Container Monitoring',
      groups: ['Internship'],
      featured: true,
      access: 'nda',
      year: '2026',
      accent: 'sky',
      scope: 'Internal company system · Code & screenshots confidential (NDA)',
      description:
        'Container monitoring dashboard providing real-time operational data, gate transaction tracking, port and depot filters, and average service time visualization.',
      highlights: [
        'Real-time operational data & gate transaction monitoring',
        'Port and depot filters with delivery and receiving activity tracking',
        'Average container service time analytics for depot operations',
      ],
      tags: ['Laravel', 'MySQL', 'Docker', 'Blade'],
      demo: '',
      repo: '',
    },
    {
      title: 'Django Portal Automation',
      category: 'PT Triutama · Process Automation',
      groups: ['Internship'],
      featured: true,
      access: 'nda',
      year: '2025',
      accent: 'violet',
      scope: 'Internal company system · Code & screenshots confidential (NDA)',
      description:
        'End-to-end Django and Selenium automation system streamlining student data entry into a certification institution web portal alongside document conversion.',
      highlights: [
        'Automated web data entry into certification web portals via Selenium',
        'Document conversion & database processing across 3 core workflows',
        'Reduced repetitive manual work and minimized human input errors',
      ],
      tags: ['Django', 'Python', 'Selenium', 'MySQL'],
      demo: '',
      repo: '',
    },
    {
      title: 'Deepfake Face Detection Thesis',
      category: 'Universitas Airlangga · Computer Vision',
      groups: ['AI & Data'],
      featured: true,
      access: 'academic',
      year: '2026',
      accent: 'violet',
      scope: 'Undergraduate Thesis · Information Systems, Universitas Airlangga',
      description:
        'Undergraduate thesis research titled "Detection of Deepfake Face Images Using a Hybrid GAN-Based Discriminator and Vision Transformer."',
      highlights: [
        'Explored hybrid GAN-based discriminator combined with Vision Transformer architecture',
        'Focused on automated detection of manipulated / synthetic face images',
        'Built as final-year Information Systems research at Universitas Airlangga',
      ],
      tags: ['Python', 'Vision Transformer', 'GAN', 'Computer Vision'],
      demo: '',
      repo: '',
    },
    {
      title: 'Raw Material Inventory BI',
      category: 'PT Semen Indonesia · Analytics',
      groups: ['Internship', 'AI & Data'],
      featured: true,
      access: 'nda',
      year: '2025',
      accent: 'amber',
      scope: 'Internal company dashboard · Data & screenshots confidential (NDA)',
      description:
        'Interactive Power BI operational dashboard developed to monitor raw material and fuel inventory levels and support data-driven plant decision-making.',
      highlights: [
        'Cleaned, analyzed, and transformed plant operational datasets',
        'Interactive KPI metrics for raw material & fuel stock monitoring',
        'Improved reporting efficiency for production planning & evaluation',
      ],
      tags: ['Power BI', 'Data Analytics', 'ETL', 'KPI Reporting'],
      demo: '',
      repo: '',
    },
    {
      title: 'Pharmacy Management System',
      category: 'Collaborative Web App',
      groups: ['Web & UI'],
      featured: false,
      access: 'academic',
      year: '2026',
      accent: 'emerald',
      scope: 'Collaborative Project · Web Engineering',
      description:
        'Collaborated in developing a web-based pharmacy management system to manage medicine stock, prescriptions, and daily operational workflows.',
      highlights: [
        'Structured medicine inventory & stock transaction tracking',
        'Clean responsive admin interface built with Bootstrap',
        'Relational MySQL database schema for inventory consistency',
      ],
      tags: ['Laravel', 'MySQL', 'Bootstrap', 'Git'],
      demo: '',
      repo: '',
    },
    {
      title: 'Healthcare Appointment Web',
      category: 'Web Application',
      groups: ['Web & UI'],
      featured: false,
      access: 'academic',
      year: '2024',
      accent: 'sky',
      scope: 'Academic Project · Web Development',
      description:
        'Web-based healthcare appointment system enabling patient booking, doctor schedule coordination, and interactive front-end form workflows.',
      highlights: [
        'Patient appointment booking & schedule tracking workflows',
        'Interactive client-side validation with JavaScript & Bootstrap',
        'Laravel + MySQL backend architecture',
      ],
      tags: ['Laravel', 'MySQL', 'Bootstrap', 'JavaScript'],
      demo: '',
      repo: '',
    },
    {
      title: 'UEFA Champions League Viz',
      category: 'Tableau · Data Visualization',
      groups: ['AI & Data'],
      featured: false,
      access: 'personal',
      year: '2024',
      accent: 'indigo',
      scope: 'Data Analytics Project · Tableau',
      description:
        'Interactive Tableau dashboard created to visualize and analyze UEFA Champions League match metrics, team standings, and player statistics.',
      highlights: [
        'Interactive tournament performance & club comparison views',
        'Multi-dimensional filtering across match & player metrics',
        'Visual storytelling designed for fast statistical insight',
      ],
      tags: ['Tableau', 'Data Viz', 'Analytics'],
      demo: '',
      repo: '',
    },
    {
      title: 'Article Evaluation System',
      category: 'Web Collaboration · Laravel',
      groups: ['Web & UI'],
      featured: false,
      access: 'academic',
      year: '2024',
      accent: 'emerald',
      scope: 'Team Project · Web Development',
      description:
        'Collaborated in developing a web-based article evaluation system using Laravel, MySQL, Bootstrap, and Git/GitHub workflows.',
      highlights: [
        'Web-based article submission and structured evaluation workflows',
        'Laravel + MySQL backend paired with responsive Bootstrap UI',
        'Team collaboration managed with Git & GitHub version control',
      ],
      tags: ['Laravel', 'MySQL', 'Bootstrap', 'Git/GitHub'],
      demo: '',
      repo: '',
    },
    {
      title: 'Digital Wallet UI/UX',
      category: 'UI/UX Design · Figma',
      groups: ['Web & UI'],
      featured: false,
      access: 'design',
      year: '2024',
      accent: 'violet',
      scope: 'Design Project · Figma',
      description:
        'Designed a responsive user interface and user experience for a digital wallet application using Figma, focused on intuitive financial flows.',
      highlights: [
        'Responsive digital wallet screens & interactive prototypes in Figma',
        'Clear balance, transfer, and transaction history user flows',
        'Consistent UI components built for mobile usability',
      ],
      tags: ['Figma', 'UI/UX Design', 'Responsive Design', 'Prototyping'],
      demo: '',
      repo: '',
    },
  ],

  // ---------- Pengalaman Kerja & Organisasi ----------
  experiences: [
    {
      role: 'Software Engineer Intern',
      company: 'PT Salam Pacific Indonesia Lines',
      shortName: 'PT SPIL',
      badge: 'SPIL',
      logo: '/logos/spil.svg',
      accent: '#ce0e2d',
      period: 'Aug 2026 - Present',
      location: 'Surabaya, Indonesia',
      highlightStat: '10+ event modules & Depo monitoring',
      description:
        'Indonesian transportation and logistics company focused on digital transformation and technology-driven operational efficiency.',
      achievements: [
        'Developed an end-to-end event management platform (Laravel 13, MySQL 8, Docker Sail, Blade, Tailwind CSS v4) with QR self check-in, transfer verification, dynamic PDF certificates, and queued emails.',
        'Supported the HRIS team in employee data archiving and built HTML-based admin UI designs for the recruitment workflow from manpower requests to onboarding.',
        'Enhanced container monitoring features via a real-time Service Time Depo dashboard with gate transactions, port/depot filters, and delivery/receiving tracking.',
      ],
      tech: ['Laravel 13', 'MySQL 8', 'Docker', 'Tailwind CSS'],
    },
    {
      role: 'Help Desk Administrator Intern',
      company: 'PPMB Universitas Airlangga',
      shortName: 'PPMB Unair',
      badge: 'PPMB',
      logo: '/logos/unair.png',
      accent: '#0ea5e9',
      period: 'Apr 2026 - May 2026',
      location: 'Surabaya, Indonesia',
      highlightStat: '500+ prospective students assisted',
      description:
        'The university admission office responsible for managing student admissions and supporting prospective students throughout registration.',
      achievements: [
        'Assisted 500+ prospective students with registration and admission processes through online and on-site support.',
        'Resolved account access, document submission, and registration issues promptly via WhatsApp and in-person services.',
      ],
      tech: ['Help Desk', 'Student Support', 'Admissions Ops'],
    },
    {
      role: 'Software Engineer Intern',
      company: 'PT Triutama Sistem Indonesia',
      shortName: 'PT Triutama · TRUST',
      badge: 'TRI',
      logo: '/logos/trust.png',
      accent: '#10b981',
      period: 'Mar 2025 - Jun 2025',
      location: 'Surabaya, Indonesia',
      highlightStat: '3 core automation processes',
      description:
        'Training and technology solutions provider focused on educational and digital transformation services.',
      achievements: [
        'Developed an end-to-end Django and Selenium automation system covering 3 core processes: automated web data entry, document conversion, and database processing.',
        'Reduced repetitive manual effort and human input errors, validated workflows, and documented architecture with cross-functional teams.',
      ],
      tech: ['Django', 'Python', 'Selenium', 'MySQL'],
    },
    {
      role: 'Production Planning and Eval Intern',
      company: 'PT. Semen Indonesia (Persero) Tbk.',
      shortName: 'Semen Indonesia',
      badge: 'SIG',
      logo: '/logos/sig.svg',
      accent: '#f59e0b',
      period: 'Jan 2025',
      location: 'Tuban, Indonesia',
      highlightStat: 'Interactive raw material & fuel BI',
      description:
        'Indonesia’s leading cement and building materials company serving domestic and international construction markets.',
      achievements: [
        'Built an interactive Power BI dashboard to monitor raw material and fuel inventory levels, supporting operational monitoring and data-driven decision-making.',
        'Cleaned, analyzed, and transformed plant operational data into visual KPI reports.',
      ],
      tech: ['Power BI', 'Data Analytics', 'KPI Reporting'],
    },
    {
      role: 'Expert Staff, Entrepreneurship & Inventory',
      company: 'Himpunan Mahasiswa Sistem Informasi',
      shortName: 'HIMSI Unair',
      badge: 'HIMSI',
      logo: '/logos/himsi.png',
      accent: '#8b5cf6',
      period: 'Feb 2023 - Dec 2023',
      location: 'Universitas Airlangga',
      highlightStat: 'Information Systems Student Council',
      description:
        'Organisational experience supporting entrepreneurship initiatives, event execution, and administrative inventory operations.',
      achievements: [
        'Coordinated entrepreneurship programs, workshops, and cross-functional academic and non-academic student events.',
        'Managed inventory records and administrative operations to improve organizational efficiency.',
      ],
      tech: ['Leadership', 'Event Planning', 'Inventory Ops'],
    },
  ],

  // ---------- Pendidikan ----------
  education: [
    {
      degree: 'Bachelor of Information System',
      school: 'Universitas Airlangga',
      period: 'Aug 2022 - Jun 2026',
      location: 'Surabaya, Indonesia',
      description:
        'Thesis: "Detection of Deepfake Face Images Using a Hybrid GAN-Based Discriminator and Vision Transformer."',
      gpa: 'GPA 3.62 / 4.00',
    },
  ],

  // ---------- Sertifikasi ----------
  certifications: [
    { name: 'Junior Web Programmer', issuer: 'BNSP Professional Certification', year: '2025' },
    { name: 'Alibaba Cloud Certified Associate (ACA) – Cloud Computing', issuer: 'Alibaba Cloud', year: '2024' },
    { name: 'Digital Talent Scholarship (Startup Enabler)', issuer: 'Komdigi × Alibaba Cloud', year: '2024' },
    { name: 'Linux Essentials & Computer Networking', issuer: 'Cisco Networking Academy', year: '2023 - 2024' },
  ],

  // ---------- Bahasa ----------
  languages: [
    { name: 'Bahasa Indonesia', level: 'Native' },
    { name: 'English', level: 'Professional Working Proficiency' },
  ],
}
