// Single source of truth for Skills ("Tech in orbit.") configuration & data

export const ORBIT_CONFIG = {
  tiltXDeg: 24,
  tiltZDeg: -7,
  maxStageWidth: 1360,
  nodeScaleMin: 0.78,
  nodeScaleMax: 1.08,
  activeScaleBoost: 1.15,
  depthOpacityMin: 0.48,
  depthOpacityMax: 1.0,
  farDepthThreshold: -0.35,
  frontLabelMinDepth: 0.12,
  dimmedNodeOpacity: 0.18,
  dimmedRingOpacity: 0.16,
  dragSensitivity: 0.014,
  dragInertiaDamping: 0.08,
  spinBoostVelocity: 2.4,
  labelSafeGapX: 118,
  labelSafeGapY: 34,
  coreRadiusDesktop: 74,
}

export const RING_CATEGORIES = [
  {
    id: 'data',
    title: 'Data & Analytics',
    shortLabel: 'Data & Analytics',
    accent: '#06b6d4',
    rx: 20,
    rz: 20.5,
    speed: 0.22,
    phaseOffset: 0.35,
  },
  {
    id: 'infra',
    title: 'Infra & Tools',
    shortLabel: 'Infra & Tools',
    accent: '#f59e0b',
    rx: 32,
    rz: 34,
    speed: 0.15,
    phaseOffset: 0.95,
  },
  {
    id: 'apps',
    title: 'Apps & Backend',
    shortLabel: 'Apps & Backend',
    accent: '#6366f1',
    rx: 43.5,
    rz: 46.5,
    speed: 0.1,
    phaseOffset: 0.15,
  },
]

export const SKILLS = [
  // ---------- Inner Ring: Data & Analytics (4) ----------
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Data & Analytics',
    ring: 'data',
    icon: 'mysql',
    brandColor: '#00758f',
    description:
      'Primary relational database for schema design, complex queries, indexing, and transaction integrity across web platforms.',
    usedIn: ['Event Management System', 'Pharmacy Management System', 'Healthcare Appointment Web'],
  },
  {
    id: 'oracle',
    name: 'Oracle',
    category: 'Data & Analytics',
    ring: 'data',
    icon: 'oracle',
    brandColor: '#f80000',
    description:
      'Enterprise relational database querying, PL/SQL operational views, and real-time depot container data reporting.',
    usedIn: ['Service Time Depo', 'PT SPIL Operations', 'Enterprise DB Coursework'],
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    category: 'Data & Analytics',
    ring: 'data',
    icon: 'powerbi',
    brandColor: '#e6a100',
    description:
      'Interactive KPI dashboards, data cleaning/ETL transformation, and plant inventory reporting for decision support.',
    usedIn: ['Raw Material Inventory BI', 'PT Semen Indonesia Internship'],
  },
  {
    id: 'tableau',
    name: 'Tableau',
    category: 'Data & Analytics',
    ring: 'data',
    icon: 'tableau',
    brandColor: '#e97627',
    description:
      'Visual analytics storytelling with multi-dimensional filters, club performance metrics, and comparative KPI charts.',
    usedIn: ['UEFA Champions League Viz', 'Data Analytics Projects'],
  },

  // ---------- Middle Ring: Infra & Tools (5) ----------
  {
    id: 'docker',
    name: 'Docker',
    category: 'Infra & Tools',
    ring: 'infra',
    icon: 'docker',
    brandColor: '#2496ed',
    description:
      'Containerized development environments and multi-service local stacks using Docker and Laravel Sail.',
    usedIn: ['Event Management System', 'Service Time Depo', 'PT SPIL Engineering'],
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'Infra & Tools',
    ring: 'infra',
    icon: 'git',
    brandColor: '#f05032',
    description:
      'Branch-based team collaboration, pull requests, conflict resolution, and structured release workflows.',
    usedIn: ['Event Management System', 'Article Evaluation System', 'All Engineering Teams'],
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'Infra & Tools',
    ring: 'infra',
    icon: 'linux',
    brandColor: '#f59e0b',
    description:
      'Command-line operations, shell scripting, file permissions, process inspection, and server administration fundamentals.',
    usedIn: ['Cisco Linux Essentials', 'Docker Dev Environments', 'Deployment Prep'],
  },
  {
    id: 'alibaba',
    name: 'Alibaba Cloud',
    category: 'Infra & Tools',
    ring: 'infra',
    icon: 'alibaba',
    brandColor: '#ff6a00',
    description:
      'Certified Associate fundamentals covering cloud compute, networking architecture, object storage, and startup deployment.',
    usedIn: ['ACA Cloud Computing', 'Komdigi Digital Talent Scholarship'],
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'Infra & Tools',
    ring: 'infra',
    icon: 'figma',
    brandColor: '#f24e1e',
    description:
      'Wireframing, responsive UI systems, interactive component libraries, and user flow prototyping before front-end builds.',
    usedIn: ['Digital Wallet UI/UX', 'HRIS Recruitment UI Design'],
  },

  // ---------- Outer Ring: Apps & Backend (9) ----------
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'Apps & Backend',
    ring: 'apps',
    icon: 'laravel',
    brandColor: '#ff2d20',
    description:
      'Full-stack PHP engineering (Laravel 13), Blade & Tailwind UI, queued emails, PDF generation, and clean REST workflows.',
    usedIn: ['Event Management System', 'Service Time Depo', 'Pharmacy Management System'],
  },
  {
    id: 'vue',
    name: 'Vue.js',
    category: 'Apps & Backend',
    ring: 'apps',
    icon: 'vue',
    brandColor: '#41b883',
    description:
      'Modular single-file components, reactive composition state, GPU-friendly animations, and accessible interactive UIs.',
    usedIn: ['Personal Space Portfolio', 'Interactive Web Frontends'],
  },
  {
    id: 'android',
    name: 'Android Native',
    category: 'Apps & Backend',
    ring: 'apps',
    icon: 'android',
    brandColor: '#3ddc84',
    description:
      'Native Android mobile application development in Java with Android Studio, Activity/Fragment lifecycles, and clean layouts.',
    usedIn: ['Mobile Computing Projects', 'Java Android Tooling'],
  },
  {
    id: 'go',
    name: 'Go',
    category: 'Apps & Backend',
    ring: 'apps',
    icon: 'go',
    brandColor: '#00add8',
    description:
      'Fast, strongly-typed backend services, clean REST APIs, and concurrency fundamentals for scalable systems.',
    usedIn: ['Academic Backend Services', 'API Architecture Practice'],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Apps & Backend',
    ring: 'apps',
    icon: 'python',
    brandColor: '#3776ab',
    description:
      'Deep learning computer vision research (GAN + Vision Transformer), Selenium automation, and analytical data pipelines.',
    usedIn: ['Deepfake Detection Thesis', 'Django Portal Automation', 'Data Processing'],
  },
  {
    id: 'django',
    name: 'Django',
    category: 'Apps & Backend',
    ring: 'apps',
    icon: 'django',
    brandColor: '#44b78b',
    description:
      'End-to-end Python web automation systems, document conversion pipelines, and database-driven portal integrations.',
    usedIn: ['Django Portal Automation', 'PT Triutama Internship'],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Apps & Backend',
    ring: 'apps',
    icon: 'java',
    brandColor: '#ea2d2e',
    description:
      'Object-oriented architecture, data structures, and Android native application logic for structured software systems.',
    usedIn: ['Android Native Apps', 'University OOP Systems'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Apps & Backend',
    ring: 'apps',
    icon: 'tailwind',
    brandColor: '#06b6d4',
    description:
      'Utility-first responsive layouts, design token consistency, and fast modern admin dashboard implementation (v4).',
    usedIn: ['Event Management System', 'SPIL Internal Dashboards'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Apps & Backend',
    ring: 'apps',
    icon: 'javascript',
    brandColor: '#d97706',
    description:
      'Modern ES modules, asynchronous browser APIs, interactive form validation, and animation choreography.',
    usedIn: ['Healthcare Appointment Web', 'Portfolio Orbit Engine', 'Client Interactions'],
  },
]

export const SOFT_SKILLS = [
  'Problem Solving',
  'Analytical Thinking',
  'Cross-Team Collaboration',
  'Operational Support',
  'Fast Learner',
  'Detail-Oriented',
]
