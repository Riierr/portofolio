import {
  NavItem,
  StatItem,
  SkillCategory,
  ProjectItem,
  ExperienceItem,
  SocialLink,
} from '../types';

export const PERSONAL_INFO = {
  name: 'Muharrir Rajuddin, S.Kom',
  nickname: 'Muharrir',
  role: 'Fresh Graduate Teknik Informatika',
  headline: 'Turning Ideas into Digital Solutions.',
  tagline: 'Fresh Graduate Teknik Informatika yang Berfokus pada Pengembangan Website, Analisis Data, dan Solusi Digital.',
  shortBio: 'Saya adalah seorang Fresh Graduate S1 Teknik Informatika dengan IPK 3,65 yang memiliki ketertarikan dalam bidang Web Development, Data Analysis, dan pengembangan solusi digital. Saya memiliki pengalaman dalam mengembangkan berbagai project berbasis web, mengolah dan menganalisis data, serta menerapkan teknologi untuk membantu menyelesaikan permasalahan secara efektif.',
  fullBio: 'Saya terbiasa mempelajari teknologi baru dan memiliki semangat untuk terus mengembangkan kemampuan di bidang teknologi informasi. Berpengalaman dalam perancangan sistem informasi, implementasi machine learning algoritma C4.5 untuk data stunting, serta pengembangan aplikasi web modern yang solutif.',
  email: 'muharrir011@gmail.com',
  phone: '+62 822-8008-7570',
  location: 'Aceh Utara / Lhokseumawe / Remote',
  status: 'Open to Work / Siap Berkontribusi',
  education: 'S1 Teknik Informatika - IPK 3.65 / 4.00 (S.Kom)',
  avatarUrl: '/profile.jpg',
  roles: [
    'Fresh Graduate Informatics',
    'Web Developer',
    'Data Enthusiast',
    'Data Science Explorer',
    'IT Solutions Builder'
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export const STATS_DATA: StatItem[] = [
  {
    label: 'IPK Kelulusan (GPA)',
    value: '3.65',
    suffix: '/ 4.00',
    description: 'Sarjana Komputer (S.Kom) S1 Teknik Informatika dengan performa akademik solid.',
    iconName: 'GraduationCap',
  },
  {
    label: 'Primary Focus',
    value: 'Web & Data',
    suffix: 'Specialty',
    description: 'Kombinasi keahlian perancangan Web Development dan Analisis Data.',
    iconName: 'Cpu',
  },
  {
    label: 'Technologies Explored',
    value: '10+',
    suffix: 'Stack',
    description: 'Framework web modern, pustaka machine learning, dan manajemen database.',
    iconName: 'FolderGit2',
  },
  {
    label: 'Passion for Learning',
    value: '∞',
    suffix: 'Growth',
    description: 'Semangat belajar tinggi dan adaptif terhadap perkembangan teknologi terbaru.',
    iconName: 'Code2',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Membangun antarmuka pengguna yang terstruktur, rapi, responsif, dan interaktif.',
    icon: 'Layout',
    skills: [
      { name: 'HTML5', level: 95, tag: 'Proficient', isPopular: true },
      { name: 'CSS3', level: 90, tag: 'Proficient', isPopular: true },
      { name: 'JavaScript', level: 88, tag: 'Proficient', isPopular: true },
      { name: 'TypeScript', level: 82, tag: 'Intermediate', isPopular: true },
      { name: 'React.js', level: 85, tag: 'Proficient', isPopular: true },
      { name: 'Tailwind CSS', level: 92, tag: 'Proficient', isPopular: true },
      { name: 'Bootstrap', level: 88, tag: 'Proficient' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Mengembangkan arsitektur server, logika bisnis, dan RESTful API.',
    icon: 'Server',
    skills: [
      { name: 'PHP', level: 88, tag: 'Proficient', isPopular: true },
      { name: 'Laravel', level: 85, tag: 'Proficient', isPopular: true },
      { name: 'Node.js', level: 80, tag: 'Intermediate', isPopular: true },
      { name: 'Express.js', level: 78, tag: 'Intermediate' },
      { name: 'RESTful API', level: 84, tag: 'Proficient' },
    ],
  },
  {
    id: 'database',
    title: 'Database & Storage',
    description: 'Manajemen basis data relasional, perancangan ERD, dan query SQL.',
    icon: 'Database',
    skills: [
      { name: 'MySQL', level: 90, tag: 'Proficient', isPopular: true },
      { name: 'PostgreSQL', level: 82, tag: 'Intermediate', isPopular: true },
      { name: 'Database Design (ERD)', level: 88, tag: 'Proficient' },
    ],
  },
  {
    id: 'data',
    title: 'Data & Machine Learning',
    description: 'Pengolahan data, visualisasi analitik, dan implementasi algoritma machine learning.',
    icon: 'BarChart3',
    skills: [
      { name: 'Python', level: 90, tag: 'Proficient', isPopular: true },
      { name: 'Pandas', level: 88, tag: 'Proficient', isPopular: true },
      { name: 'NumPy', level: 85, tag: 'Proficient', isPopular: true },
      { name: 'Scikit-learn', level: 82, tag: 'Intermediate', isPopular: true },
      { name: 'Algoritma C4.5 & Decision Tree', level: 92, tag: 'Specialist', isPopular: true },
      { name: 'K-Means Clustering', level: 80, tag: 'Intermediate' },
      { name: 'ARIMA & LSTM (Forecasting)', level: 78, tag: 'Intermediate' },
      { name: 'Matplotlib', level: 82, tag: 'Proficient' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platform',
    description: 'Ekosistem pengembangan perangkat lunak, kolaborasi, dan visualisasi interaktif.',
    icon: 'Wrench',
    skills: [
      { name: 'Git & GitHub', level: 88, tag: 'Proficient', isPopular: true },
      { name: 'VS Code', level: 95, tag: 'Expert', isPopular: true },
      { name: 'Streamlit', level: 85, tag: 'Proficient', isPopular: true },
      { name: 'Figma', level: 78, tag: 'Intermediate' },
      { name: 'Google Colab', level: 90, tag: 'Proficient' },
      { name: 'Laragon', level: 92, tag: 'Proficient' },
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'stunting-c45-classification',
    title: 'Klasifikasi Status Stunting Menggunakan Algoritma C4.5',
    shortDescription: 'Project penelitian & skripsi: "Implementasi Model Algoritma C4.5 untuk Klasifikasi Status Stunting di Kabupaten Aceh Utara" berbasis Python & Data Mining.',
    fullDescription: 'Proyek penelitian ilmiah untuk membantu tenaga kesehatan dan pengambil kebijakan dalam mendeteksi dan mengklasifikasikan status stunting serta gizi balita/anak di Kabupaten Aceh Utara. Sistem memanfaatkan algoritma Pohon Keputusan (Decision Tree) C4.5 dengan atribut usia, berat badan, tinggi badan, jenis kelamin, serta perhitungan IMT/IMD, dan dievaluasi menggunakan Confusion Matrix.',
    category: 'data',
    tags: ['Python', 'Algoritma C4.5', 'Decision Tree', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Streamlit'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    demoUrl: 'https://github.com/Riierr',
    githubUrl: 'https://github.com/Riierr/stunting-classification-c45',
    highlights: [
      'Pengolahan dan pembersihan dataset status gizi anak di Kabupaten Aceh Utara',
      'Implementasi algoritma C4.5 dengan kalkulasi Entropy dan Information Gain Ratio',
      'Analisis atribut komprehensif: usia, berat badan, tinggi badan, jenis kelamin, dan IMT/IMD',
      'Evaluasi performa model menggunakan Confusion Matrix (Accuracy, Precision, Recall)',
      'Visualisasi pohon keputusan dan dashboard prediksi interaktif'
    ],
    featured: true,
  },
  {
    id: 'internship-management-system',
    title: 'Sistem Informasi Pengelolaan Peserta Magang (BPS Aceh Utara)',
    shortDescription: 'Konsep & prototipe website terintegrasi untuk pengelolaan administrasi peserta magang: absensi, biodata, dan arsip surat masuk/keluar.',
    fullDescription: 'Sistem informasi yang dirancang berdasarkan hasil magang di BPS Kabupaten Aceh Utara. Dirancang untuk mengotomasi proses administrasi peserta magang, mulai dari pencatatan biodata mandiri, sistem absensi terpusat, hingga manajemen disposisi dan pengarsipan surat masuk serta surat keluar secara digital dan efisien.',
    category: 'web',
    tags: ['TypeScript', 'React.js', 'Laravel', 'Tailwind CSS', 'MySQL', 'System Design'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    demoUrl: 'https://github.com/Riierr',
    githubUrl: 'https://github.com/Riierr/internship-management-system',
    highlights: [
      'Perancangan sistem menyeluruh: User Persona, Problem Statement, Stakeholder Map, dan Solution Concept',
      'Perancangan Flowchart alur kerja absensi dan disposisi surat masuk/keluar',
      'Modul biodata digital dan verifikasi peserta magang terstruktur',
      'Antarmuka modern dan responsif dengan React, TypeScript, dan Tailwind CSS',
      'Integrasi basis data relasional MySQL untuk pencatatan rekapitulasi real-time'
    ],
    featured: true,
  },
  {
    id: 'data-science-forecasting-ml',
    title: 'Eksplorasi Data Science, Machine Learning & Forecasting',
    shortDescription: 'Kumpulan implementasi model analitik: K-Means Clustering, peramalan time-series ARIMA & LSTM, serta visualisasi dashboard Streamlit.',
    fullDescription: 'Kompilasi proyek analisis data dan pembelajaran mesin untuk mengeksplorasi berbagai skenario data dunia nyata. Mencakup segmentasi klasterisasi data menggunakan K-Means, peramalan tren waktu (Forecasting) dengan ARIMA dan LSTM, serta penyajian visual interaktif menggunakan Streamlit dan Matplotlib.',
    category: 'data',
    tags: ['Python', 'K-Means', 'ARIMA', 'LSTM', 'Scikit-learn', 'Streamlit', 'NumPy'],
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
    demoUrl: 'https://github.com/Riierr',
    githubUrl: 'https://github.com/Riierr/data-science-forecasting-exploration',
    highlights: [
      'Analisis Klasterisasi Data menggunakan Algoritma K-Means & metode Elbow',
      'Pemodelan Time Series Forecasting dengan ARIMA dan Deep Learning LSTM',
      'Dashboard eksplorasi data interaktif berbasis Streamlit untuk visualisasi dinamis',
      'Pipeline Exploratory Data Analysis (EDA) dan penanganan data anomali'
    ],
    featured: true,
  },
  {
    id: 'modern-web-solutions-portal',
    title: 'Interactive Web & Digital Solutions Showcase Platform',
    shortDescription: 'Platform website personal modern dengan desain responsif, arsitektur modular TypeScript, dan performa tinggi.',
    fullDescription: 'Website portofolio yang dirancang dari awal dengan prinsip Clean Code, Semantic HTML, animasi interaktif Framer Motion, dan sistem tema terang yang elegan untuk merepresentasikan profil profesional secara maksimal.',
    category: 'web',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    demoUrl: 'https://github.com/Riierr',
    githubUrl: 'https://github.com/Riierr/personal-digital-solutions',
    highlights: [
      'Struktur komponen modular dan scalable menggunakan TypeScript & React',
      'Desain modern, clean, dan profesional dengan sistem warna light yang nyaman di mata',
      'Dukungan aksesibilitas penuh dan integrasi SEO friendly',
      'Animasi halus dan transisi responsif di berbagai ukuran layar'
    ],
    featured: false,
  },
];

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: 'bps-aceh-utara-internship',
    title: 'Peserta Magang Nasional',
    organization: 'BPS (Badan Pusat Statistik) Kabupaten Aceh Utara',
    location: 'Kabupaten Aceh Utara, Aceh',
    period: 'Program Magang Nasional',
    type: 'internship',
    description: 'Berperan aktif dalam pengolahan data statistik, pekerjaan administrasi, serta perancangan konsep sistem informasi pengelolaan peserta magang.',
    responsibilities: [
      'Melakukan perekapan, validasi, dan pengolahan data statistik secara terstruktur.',
      'Membantu pekerjaan administrasi harian dan pengelolaan data pada instansi BPS Kabupaten Aceh Utara.',
      'Terlibat aktif dalam diskusi pengembangan sistem informasi dan digitalisasi proses administrasi.',
      'Mengembangkan konsep website untuk pengelolaan peserta magang yang mencakup modul absensi, biodata peserta, serta pengelolaan surat masuk dan surat keluar.',
      'Melakukan perancangan awal sistem yang komprehensif, meliputi User Persona, Problem Statement, Stakeholder Analysis, Flowchart, dan Solution Concept.'
    ],
    technologies: ['Data Processing', 'System Analysis', 'Flowchart Design', 'User Persona', 'Web Concept', 'Administration'],
  },
  {
    id: 's1-teknik-informatika-degree',
    title: 'Sarjana Komputer (S.Kom) - S1 Teknik Informatika',
    organization: 'Fakultas Teknik / Ilmu Komputer',
    location: 'Indonesia',
    period: 'Lulusan Sarjana Komputer',
    type: 'education',
    description: 'Lulus dengan IPK 3.65 / 4.00 dengan spesialisasi pada Rekayasa Perangkat Lunak, Data Mining, dan Machine Learning.',
    responsibilities: [
      'Skripsi: "Implementasi Model Algoritma C4.5 untuk Klasifikasi Status Stunting di Kabupaten Aceh Utara"',
      'Fokus Keahlian: Pemrograman Web (React, Laravel, PHP, JS/TS), Basis Data (MySQL, PostgreSQL), dan Analisis Data (Python, Scikit-learn).',
      'Mempelajari dan menerapkan prinsip Clean Architecture, Algoritma & Struktur Data, serta Metodologi Riset Teknologi Informasi.'
    ],
    technologies: ['Teknik Informatika', 'Python', 'Algoritma C4.5', 'React', 'Laravel', 'MySQL', 'Data Science'],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'GitHub',
    url: 'https://github.com/Riierr',
    username: '@Riierr',
    icon: 'Github',
  },
  {
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/in/muharrirrajuddin911/',
    username: 'Muharrir Rajuddin',
    icon: 'Linkedin',
  },
  {
    platform: 'Instagram',
    url: 'https://www.instagram.com/muharrir_rajuddin/',
    username: '@muharrir_rajuddin',
    icon: 'Instagram',
  },
  {
    platform: 'Email',
    url: 'mailto:muharrir011@gmail.com',
    username: 'muharrir011@gmail.com',
    icon: 'Mail',
  },
  {
    platform: 'WhatsApp',
    url: 'https://wa.me/6282280087570',
    username: '+62 822-8008-7570',
    icon: 'Phone',
  },
];
