import {
  Project,
  SkillItem,
  ExperienceItem,
  AchievementItem,
  TestimonialItem,
  CvData,
} from '../types';

export const personalInfo = {
  name: 'Salwa Jihan Aulia',
  role: 'Mahasiswa Sistem Informasi',
  tagline: 'Sistem Informasi Akuntansi · Tata Kelola Data · Pengembangan Web',
  university: 'Universitas Komputama Cilacap',
  major: 'S1 Sistem Informasi',
  previousVocational: 'SMKN Karangpucung — Jurusan Akuntansi',
  cohortYear: '2026',
  location: 'Cilacap, Jawa Tengah, Indonesia',
  avatarImage: '/assets/aistudio/WhatsApp_Image_2026-10-26_at_01.02.36_f7bed686.jpeg',
  originalPdfPhoto: '/salwa_photo_0.jpg',
  pdfPath: '/assets/aistudio/CV_Profesional_-_Salwa_Jihan_Aulia_5c8bc402.pdf',
  portfolioPdfPath: '/assets/aistudio/Portofolio_67c513ec.pdf',
  certificatesPdfPath: '/assets/aistudio/sertifikat_f988b0ba.pdf',
  heroLead:
    'Mahasiswa S1 Sistem Informasi di Universitas Komputama Cilacap dengan latar belakang vokasi Akuntansi dari SMKN Karangpucung. Menggabungkan ketelitian pembukuan finansial dengan pemikiran sistemik sistem informasi.',
  aboutIntro:
    'Saya adalah mahasiswa Program Studi S1 Sistem Informasi (Angkatan 2026) di Universitas Komputama Cilacap yang membangun fondasi akademiknya di atas keahlian vokasi Akuntansi dari SMKN Karangpucung. Kebiasaan menyusun jurnal, rekonsiliasi, dan verifikasi data keuangan membentuk cara pandang saya bahwa perangkat lunak dan sistem informasi bisnis harus selalu berangkat dari kerapian data dan kejelasan alur kerja nyata.',
  vision:
    'Menjadi profesional Sistem Informasi yang mampu menjembatani ketelitian tata kelola akuntansi dengan perancangan sistem digital yang akurat, akuntabel, dan mudah digunakan.',
  mission:
    'Terus mengembangkan kemampuan di bidang perancangan sistem informasi bisnis, pengelolaan data terstruktur, pemrograman web, serta kepemimpinan adaptif sesuai nilai IDEAL Universitas Komputama.',
  contact: {
    email: 'salwajihanaulia2@gmail.com',
    phone: '+62 831-6958-0604',
    phoneClean: '6283169580604',
    instagram: '@squel_sytr',
    instagramUrl: 'https://instagram.com/squel_sytr',
    linkedinDefault: 'https://www.linkedin.com/in/salwa-jihan-aulia',
    linkedinDisplay: 'linkedin.com/in/salwa-jihan-aulia',
  },
};

export const projectsData: Project[] = [
  {
    id: 'sistem-informasi-akuntansi',
    title: 'Perancangan Alur Sistem Informasi Akuntansi (SIA)',
    subtitle: 'Integrasi Proses Bisnis Akuntansi ke dalam Alur Kerja Aplikasi Digital',
    category: 'Sistem & Akuntansi',
    course: 'Pengembangan Kompetensi SIA',
    year: '2026',
    role: 'Perancang Alur Sistem',
    team: 'Studi Mandiri · Universitas Komputama',
    image: '/src/assets/images/project_accounting_systems_1796016891703.jpg',
    objective:
      'Menghubungkan pemahaman siklus pembukuan akuntansi dengan alur kerja aplikasi digital agar pencatatan transaksi hingga pelaporan tersusun logis dan minim kesalahan input.',
    results:
      'Pemodelan alur sistem informasi akuntansi, struktur data logis, dan dokumentasi kebutuhan pengguna yang siap diterjemahkan ke aplikasi bisnis.',
    summary:
      'Inisiatif pengembangan diri yang mengawinkan latar belakang vokasi Akuntansi dengan prinsip rekayasa sistem informasi untuk menciptakan alur pencatatan keuangan digital yang terstruktur.',
    details: {
      problemContext:
        'Dalam banyak operasional usaha, proses pencatatan jurnal akuntansi masih terpisah dari alur transaksi harian sehingga menyulitkan rekonsiliasi data. Proyek konseptual ini memetakan titik integrasi antara bukti transaksi, jurnal umum, hingga laporan neraca secara sistematis.',
      deliverables: [
        'Pemetaan Alur Proses Bisnis Akuntansi ke Workflow Aplikasi Digital',
        'Rancangan Struktur Data Logis untuk Jurnal & Rekonsiliasi',
        'Dokumentasi Verifikasi & Validasi Input Data Finansial',
        'Penerapan Prinsip Adaptif & Kepemimpinan Nilai IDEAL',
      ],
      impact:
        'Memperkuat kesiapan praktis dalam membangun Sistem Informasi Akuntansi yang mengutamakan akurasi, kerapian data, dan akuntabilitas proses.',
    },
  },
  {
    id: 'spreadsheet-audit-finansial',
    title: 'Pembukuan Jurnal, Rekonsiliasi & Audit Data Spreadsheet',
    subtitle: 'Pengolahan Data Keuangan Terstruktur Berbasis Aplikasi Pengolah Angka',
    category: 'Sistem & Akuntansi',
    course: 'Studi Keahlian Akuntansi',
    year: 'SMKN Karangpucung',
    role: 'Penyusun Laporan & Auditor Data',
    team: 'Praktik Vokasi Akuntansi (3 Tahun)',
    image: '/src/assets/images/project_spreadsheet_audit_1796016891732.jpg',
    objective:
      'Menyusun laporan keuangan, pembukuan jurnal umum, dan rekonsiliasi data finansial secara rapi, teliti, dan dapat diverifikasi.',
    results:
      'Template pembukuan dan lembar audit spreadsheet terstruktur yang mendukung penelusuran angka (audit trail) dan ketepatan saldo akhir.',
    summary:
      'Rangkaian praktik keahlian akuntansi selama 3 tahun dalam mengoperasikan perangkat pengolah angka (spreadsheet) untuk penyusunan jurnal umum, rekonsiliasi, dan verifikasi data finansial.',
    details: {
      problemContext:
        'Kesalahan sekecil apa pun dalam pencatatan transaksi dapat memengaruhi keseimbangan neraca. Praktik ini melatih disiplin verifikasi data berlapis, kerapian dokumentasi angka, serta tanggung jawab terhadap keakuratan laporan keuangan.',
      deliverables: [
        'Pembukuan Jurnal Umum & Buku Besar Terstruktur',
        'Lembar Rekonsiliasi & Pengecekan Kesesuaian Saldo',
        'Formula Spreadsheet Otomatis untuk Rekapitulasi Finansial',
        'Laporan Keuangan Periodik Siap Evaluasi',
      ],
      impact:
        'Membentuk standar ketelitian tinggi dan pola pikir terstruktur yang kini menjadi fondasi utama saat mempelajari struktur data dan sistem informasi.',
    },
  },
  {
    id: 'manajemen-informasi-islam',
    title: 'Makalah & Presentasi Manajemen Informasi Islam',
    subtitle: 'Kajian Etika, Akuntabilitas, dan Tata Kelola Informasi dalam Perspektif Islam',
    category: 'Kajian Akademik',
    course: 'Pendidikan Agama',
    year: '2026',
    role: 'Penyusun Makalah & Presenter',
    team: 'Kolaborasi Tim (2 Orang)',
    image: '/src/assets/images/case_study_islamic_information_1792954075916.jpg',
    objective: 'Membahas pengelolaan dan tata kelola informasi dari sudut pandang nilai-nilai Islam.',
    results: 'Naskah makalah ilmiah lengkap beserta slide presentasi visual yang terstruktur.',
    summary:
      'Kajian akademik yang memadukan nilai moral Islam (Tabayyun, Amanah, Shiddiq, Fathanah) sebagai landasan etika dalam tata kelola data dan keamanan informasi digital.',
    details: {
      problemContext:
        'Di tengah derasnya arus informasi digital, tata kelola sistem tidak cukup hanya berfokus pada efisiensi teknis tanpa integritas moral. Makalah ini menjabarkan prinsip-prinsip etika Islam sebagai kerangka perlindungan data, validasi informasi, dan akuntabilitas sistem.',
      deliverables: [
        'Naskah Makalah Akademik Lengkap Terstruktur (Bab I – IV)',
        'Slide Presentasi Edukatif Berbasis Hierarki Visual',
        'Pemetaan Nilai Etika Islam terhadap Tata Kelola Data Modern',
      ],
      impact:
        'Memperkaya perspektif akademik mengenai pentingnya verifikasi data (tabayyun) dan perlindungan amanah data pengguna dalam pengembangan teknologi.',
      islamicPrinciples: [
        {
          name: 'Tabayyun',
          arabic: 'التثبت والتبين',
          meaning: 'Verifikasi, validasi, dan klarifikasi kebenaran data sebelum diproses atau disebarkan.',
          applicationInIT:
            'Validasi input pengguna, pengecekan integritas data (data cleansing), serta mencegah pemrosesan informasi keliru.',
        },
        {
          name: 'Amanah',
          arabic: 'الأمانة',
          meaning: 'Tanggung jawab penuh dalam menjaga kerahasiaan dan kepercayaan data yang dititipkan.',
          applicationInIT:
            'Perlindungan privasi pengguna, kontrol akses berbasis peran, dan kepatuhan etika keamanan informasi.',
        },
        {
          name: 'Shiddiq',
          arabic: 'الصدق',
          meaning: 'Kejujuran dan integritas dalam menyajikan fakta serta pelaporan tanpa manipulasi.',
          applicationInIT:
            'Transparansi pencatatan log sistem dan integritas laporan keuangan tanpa rekayasa data.',
        },
        {
          name: 'Fathanah',
          arabic: 'الفطانة',
          meaning: 'Kecerdasan dan kebijaksanaan profesional dalam merancang solusi yang tepat guna.',
          applicationInIT:
            'Pemilihan struktur data efisien dan perancangan alur sistem yang benar-benar memecahkan masalah pengguna.',
        },
      ],
    },
  },
  {
    id: 'portofolio-web-interaktif',
    title: 'Portofolio Web & Curriculum Vitae Interaktif',
    subtitle: 'Pengembangan Antarmuka Web Modern dengan React, TypeScript & Tailwind CSS',
    category: 'Pengembangan Web',
    course: 'Proyek Mandiri Web',
    year: '2026',
    role: 'Perancang UI & Pengembang Web',
    team: 'Universitas Komputama Cilacap',
    image: '/src/assets/images/project_web_portfolio_ui_1796017633666.jpg',
    objective:
      'Merancang etalase digital profesional untuk menampilkan profil, rekam jejak pendidikan, karya, serta CV siap cetak dalam satu pengalaman web yang rapi dan responsif.',
    results:
      'Website portofolio responsif dengan fitur CV A4 cetak-PDF (Modern & ATS-Friendly), galeri proyek terfilter, dan integrasi kontak langsung.',
    summary:
      'Implementasi langsung kemampuan pengembangan web modern untuk menghadirkan identitas profesional yang bersih, mudah dijelajahi di desktop maupun perangkat mobile.',
    details: {
      problemContext:
        'Dokumen statis saja sering kali terbatas dalam menampilkan konteks karya secara menyeluruh. Website ini dibangun agar perekrut, dosen, maupun rekan kolaborasi dapat menelusuri portofolio dan mengunduh CV dengan cepat.',
      deliverables: [
        'Antarmuka Responsif Desktop, Tablet & Smartphone',
        'Sistem Dokumen CV Interaktif Siap Cetak A4 & ATS-Friendly',
        'Arsitektur Komponen Terstruktur dengan TypeScript',
      ],
      impact:
        'Menjadi representasi identitas digital profesional sekaligus bukti nyata penerapan pemrograman web.',
    },
  },
];

export const skillsData: SkillItem[] = [
  {
    id: 'sk-1',
    name: 'Akuntansi & Pembukuan',
    type: 'Teknis',
    levelLabel: 'Kuat (Vokasi 3 Tahun)',
    proficiency: 90,
    description:
      'Penyusunan laporan keuangan, pembukuan jurnal umum, buku besar, serta rekonsiliasi transaksi finansial.',
    evidence: 'Sertifikasi BNSP SAK ETAP · PKL KSP Surya Mandiri · SMKN Karangpucung',
  },
  {
    id: 'sk-2',
    name: 'Pengolahan Data Excel / Spreadsheet',
    type: 'Teknis',
    levelLabel: 'Mahir Praktik',
    proficiency: 88,
    description:
      'Pengoperasian aplikasi pengolah angka untuk audit data finansial, rekapitulasi saldo, dan otomasi tabel perhitungan.',
    evidence: 'Audit & Analisis Data Finansial SMKN Karangpucung',
  },
  {
    id: 'sk-3',
    name: 'Analisis Data Logis & Struktur Data',
    type: 'Teknis',
    levelLabel: 'Berkembang Aktif',
    proficiency: 82,
    description:
      'Mengembangkan logika komputasional, ketelitian verifikasi data, dan pengorganisasian struktur informasi.',
    evidence: 'S1 Sistem Informasi · Universitas Komputama',
  },
  {
    id: 'sk-4',
    name: 'Perancangan Alur Sistem & Pemrograman Dasar',
    type: 'Teknis',
    levelLabel: 'Berkembang Aktif',
    proficiency: 80,
    description:
      'Integrasi pemahaman proses bisnis akuntansi ke alur kerja aplikasi digital (SIA) serta dasar pengembangan web.',
    evidence: 'Sistem Informasi Akuntansi (SIA) · 2026',
  },
  {
    id: 'sk-5',
    name: 'Komunikasi & Kerja Sama Tim',
    type: 'Nonteknis',
    levelLabel: 'Kuat',
    proficiency: 88,
    description:
      'Kolaborasi penyusunan karya ilmiah, penyampaian presentasi terstruktur, serta komunikasi yang jelas dan sopan.',
    evidence: 'Penyusun & Presenter Makalah Tim · 2026',
  },
  {
    id: 'sk-6',
    name: 'Kerapian, Ketelitian & Verifikasi Data',
    type: 'Nonteknis',
    levelLabel: 'Kuat',
    proficiency: 92,
    description:
      'Kebiasaan teliti dalam memeriksa keakuratan angka, dokumen, dan tanggung jawab terhadap keabsahan informasi.',
    evidence: 'Praktik Pembukuan & Rekonsiliasi Keuangan',
  },
  {
    id: 'sk-7',
    name: 'Kepemimpinan Adaptif (Nilai IDEAL)',
    type: 'Nonteknis',
    levelLabel: 'Aktif Diterapkan',
    proficiency: 84,
    description:
      'Penerapan sikap adaptif, kemauan belajar berkelanjutan, dan tanggung jawab sesuai nilai IDEAL Universitas Komputama.',
    evidence: 'Pengembangan Diri Mahasiswa · 2026',
  },
  {
    id: 'sk-8',
    name: 'Bahasa Inggris Akademik Profesional',
    type: 'Nonteknis',
    levelLabel: 'Berkembang Aktif',
    proficiency: 76,
    description:
      'Pengembangan kemampuan membaca literatur teknis dan komunikasi akademik profesional dalam Bahasa Inggris.',
    evidence: 'TOEIC Prediction Skor 430 (AMEC, Feb 2026) · S1 Sistem Informasi',
  },
];

export const defaultExperienceList: ExperienceItem[] = [
  {
    id: 'exp-1',
    title: 'Mahasiswa S1 Sistem Informasi (Kelas A)',
    organization: 'Universitas Komputama Cilacap',
    period: '2026 – Sekarang',
    category: 'Akademik',
    highlights: [
      'Berfokus pada perancangan sistem informasi bisnis, pemrograman dasar, dan struktur data.',
      'Mengembangkan kemampuan logika komputasional dan Bahasa Inggris akademik profesional.',
      'Menerapkan konsep adaptif dan kepemimpinan sesuai nilai IDEAL Universitas Komputama.',
    ],
  },
  {
    id: 'exp-3',
    title: 'Pengembangan Kompetensi Sistem Informasi Akuntansi (SIA)',
    organization: 'Proyek Mandiri & Kolaborasi Akademik',
    period: '2026',
    category: 'Pengembangan',
    highlights: [
      'Mengintegrasikan pemahaman proses bisnis akuntansi ke dalam alur kerja aplikasi digital.',
      'Menyusun makalah ilmiah & slide presentasi Manajemen Informasi Islam bersama rekan tim.',
    ],
  },
  {
    id: 'exp-pkl',
    title: 'Praktik Kerja Lapangan (PKL) — Konsentrasi Akuntansi',
    organization: 'KSP Surya Mandiri (Koperasi Simpan Pinjam)',
    period: '14 Jul – 14 Nov 2025',
    category: 'Magang / Organisasi',
    highlights: [
      'Melaksanakan Praktik Kerja Lapangan selama 4 bulan penuh di KSP Surya Mandiri sebagai siswa konsentrasi Akuntansi SMKN Karangpucung.',
      'Menerapkan ketelitian administrasi, pembukuan transaksi, dan pengolahan data keuangan di lingkungan kerja nyata.',
    ],
  },
  {
    id: 'exp-osis',
    title: 'Anggota OSIS (Predikat A / Amat Baik)',
    organization: 'OSIS SMK Negeri Karangpucung',
    period: 'Periode 2024 – 2025',
    category: 'Magang / Organisasi',
    highlights: [
      'Berpartisipasi aktif dan mengabdi dalam kepengurusan Organisasi Siswa Intra Sekolah (OSIS) SMKN Karangpucung.',
      'Meraih Predikat A (Amat Baik) atas kontribusi dan kedisiplinan selama masa bakti 2024–2025.',
    ],
  },
  {
    id: 'exp-mpls',
    title: 'Panitia Masa Pengenalan Lingkungan Sekolah (MPLS)',
    organization: 'SMK Negeri Karangpucung',
    period: '22 – 24 Juli 2024',
    category: 'Magang / Organisasi',
    highlights: [
      'Bertugas sebagai panitia pelaksana kegiatan Masa Pengenalan Lingkungan Sekolah (MPLS) bagi peserta didik baru SMKN Karangpucung.',
    ],
  },
  {
    id: 'exp-panitia-wisuda',
    title: 'Panitia Pelepasan dan Wisuda Siswa Kelas XII (Angkatan 18)',
    organization: 'SMK Negeri Karangpucung',
    period: '7 Mei 2024 · TA 2023/2024',
    category: 'Magang / Organisasi',
    image: '/assets/aistudio/panitia__1b7b0ed2.jpeg',
    imageCaption: 'Dokumentasi tim panitia Pelepasan & Wisuda Kelas XII Angkatan 18 SMK Negeri Karangpucung (7 Mei 2024).',
    highlights: [
      'Berpartisipasi aktif sebagai panitia dalam acara Pelepasan dan Wisuda Siswa Kelas XII Angkatan 18 SMK Negeri Karangpucung.',
      'Berkolaborasi bersama tim kepanitiaan untuk mendukung koordinasi teknis, persiapan panggung, dan kelancaran jalannya acara.',
    ],
  },
  {
    id: 'exp-2',
    title: 'Studi Keahlian Akuntansi (Vokasi)',
    organization: 'SMKN Karangpucung',
    period: '3 Tahun',
    category: 'Vokasi',
    highlights: [
      'Menyusun laporan keuangan, pembukuan jurnal umum, dan proses rekonsiliasi.',
      'Mengoperasikan aplikasi pengolah angka (spreadsheet) untuk audit dan pengolahan data finansial.',
      'Melatih kerapian, ketelitian, dan tanggung jawab terhadap verifikasi data.',
    ],
  },
];

export const defaultAchievementsList: AchievementItem[] = [
  {
    id: 'ach-bnsp',
    title: 'Sertifikat Kompetensi Teknisi Akuntansi (Klaster SAK ETAP)',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP) · LSP Teknisi Akuntansi',
    year: '30 Des 2025',
    category: 'Sertifikat',
    credentialNumber: 'No. 69200 3313 0062646 2025 · Reg. JAP 029 03609 2025',
    validUntil: 'Berlaku 3 Tahun',
    pdfPage: 1,
    certificateImage: '/assets/certificates/page-1.jpg',
    description:
      'Dinyatakan kompeten secara nasional pada bidang Teknisi Akuntansi dengan kualifikasi Klaster Penyusunan Laporan Keuangan Berbasis SAK ETAP.',
  },
  {
    id: 'ach-toeic',
    title: 'Certificate of Achievement — TOEIC Prediction Test (Skor 430)',
    issuer: 'American English Course (AMEC) · Di SMKN Karangpucung',
    year: '03 Feb 2026',
    category: 'Sertifikat',
    credentialNumber: 'No. 482 / AMEC / II / 2026',
    validUntil: 'Listening 140 · Reading 290 (Berlaku 2 Tahun)',
    pdfPage: 4,
    certificateImage: '/assets/certificates/page-4.jpg',
    description:
      'Meraih skor total 430 pada ujian TOEIC Prediction Test yang diselenggarakan oleh lembaga tes terdaftar di Dinas Pendidikan Kab. Banyumas.',
  },
  {
    id: 'ach-pkl',
    title: 'Sertifikat Praktik Kerja Lapangan (PKL) — Akuntansi',
    issuer: 'KSP Surya Mandiri · SMK Negeri Karangpucung',
    year: '14 Nov 2025',
    category: 'Sertifikat',
    credentialNumber: 'NIS 2307067 · Periode 14 Juli – 14 November 2025',
    pdfPage: 2,
    certificateImage: '/assets/certificates/page-2.jpg',
    description:
      'Menyelesaikan Praktik Kerja Lapangan (PKL) bidang konsentrasi Akuntansi selama 4 bulan di KSP Surya Mandiri.',
  },
  {
    id: 'ach-2',
    title: 'Karya Ilmiah & Presentasi Manajemen Informasi Islam',
    issuer: 'Program Studi Sistem Informasi · Universitas Komputama Cilacap',
    year: '2026',
    category: 'Akademik',
    description:
      'Menyusun makalah akademik lengkap dan slide presentasi tentang etika pengelolaan informasi (Tabayyun, Amanah, Shiddiq, Fathanah).',
  },
  {
    id: 'ach-1',
    title: 'Penyelesaian Studi Vokasi Keahlian Akuntansi',
    issuer: 'SMK Negeri Karangpucung',
    year: '3 Tahun Studi',
    category: 'Akademik',
    description:
      'Menuntaskan pendidikan kejuruan jurusan Akuntansi dengan penguasaan pembukuan jurnal umum, rekonsiliasi, dan pengolahan data spreadsheet.',
  },
  {
    id: 'ach-osis',
    title: 'Piagam Penghargaan Anggota OSIS (Predikat A / Amat Baik)',
    issuer: 'SMK Negeri Karangpucung',
    year: '05 Feb 2026',
    category: 'Non-Akademik',
    credentialNumber: 'No. 420/OSIS/SMKNEKA/II/2026 · Periode 2024–2025',
    pdfPage: 3,
    certificateImage: '/assets/certificates/page-3.jpg',
    description:
      'Penghargaan resmi atas partisipasi aktif dan pengabdian sebagai anggota Organisasi Siswa Intra Sekolah (OSIS) dengan predikat Amat Baik.',
  },
  {
    id: 'ach-mpls',
    title: 'Piagam Penghargaan Panitia MPLS SMKN Karangpucung',
    issuer: 'SMK Negeri Karangpucung',
    year: '24 Jul 2024',
    category: 'Non-Akademik',
    credentialNumber: 'No. 015/MPLS/SMKNEKA/VII/2024 · 22–24 Juli 2024',
    pdfPage: 7,
    certificateImage: '/assets/certificates/page-7.jpg',
    description:
      'Penghargaan atas kontribusi sebagai Panitia dalam kegiatan Masa Pengenalan Lingkungan Sekolah (MPLS) SMK Negeri Karangpucung.',
  },
  {
    id: 'ach-bkc',
    title: 'Evaluasi Kenaikan Tingkat Bandung Karate Club (BKC)',
    issuer: 'PB Bandung Karate Club (FORKI) · Ranting SMKN Karangpucung',
    year: '02 Mar 2024',
    category: 'Non-Akademik',
    credentialNumber: '16 Materi Ujian Teknik Dasar, Kata & Kumite',
    pdfPage: 6,
    certificateImage: '/assets/certificates/page-6.jpg',
    description:
      'Mengikuti dan menyelesaikan 16 materi ujian bela diri Bandung Karate Club (anggota FORKI) dengan hasil nilai Baik (B) dan Cukup Baik (CB).',
  },
  {
    id: 'ach-lddk',
    title: 'Sertifikat Latihan Dasar Disiplin Korps (LDDK) — Hasil: Baik',
    issuer: 'Komandan Kodim 0703/Cilacap · SMKN Karangpucung',
    year: '02 Sep 2023',
    category: 'Non-Akademik',
    credentialNumber: 'No. LDDK / 067 / IX / 2023 · 21 Agu – 02 Sep 2023',
    pdfPage: 5,
    certificateImage: '/assets/certificates/page-5.jpg',
    description:
      'Menyelesaikan pelatihan PBB, kedisiplinan & etika, kepemimpinan, bela negara, Latsarmil, serta samapta dengan hasil Baik.',
  },
  {
    id: 'ach-pramuka',
    title: 'Piagam Penghargaan Penerimaan Tamu Ambalan Pramuka',
    issuer: 'Gerakan Pramuka Gugus Depan Cilacap 13-137 / 13-138',
    year: '23 Jul 2023',
    category: 'Non-Akademik',
    credentialNumber: 'No. 427/13.137-13.138/VII/2023 · 21–23 Juli 2023',
    pdfPage: 8,
    certificateImage: '/assets/certificates/page-8.jpg',
    description:
      'Penghargaan sebagai peserta kegiatan Penerimaan Tamu Ambalan Prabu Pandu Dewanata – Dewi Kunthi Nalibrata Pangkalan SMKN Karangpucung.',
  },
];

export const defaultTestimonialsList: TestimonialItem[] = [
  {
    id: 'test-slot-1',
    quote:
      '“[Placeholder Testimoni Dosen Pembimbing / Guru] — Ruang ini disiapkan untuk kutipan rekomendasi asli dari dosen pembimbing atau guru pengampu mengenai ketelitian, etika belajar, dan kemampuan analisis Anda.”',
    authorName: 'Nama Pembimbing / Pengajar',
    authorRole: 'Dosen Pembimbing / Guru Akuntansi',
    organization: 'Universitas Komputama / SMKN Karangpucung',
    isPlaceholder: true,
  },
  {
    id: 'test-slot-2',
    quote:
      '“[Placeholder Testimoni Rekan Tim / Klien] — Ruang ini disiapkan untuk ulasan nyata dari rekan penyusun makalah, anggota tim proyek, atau pihak yang pernah bekerja sama dengan Anda.”',
    authorName: 'Nama Rekan Kolaborasi',
    authorRole: 'Rekan Tim Proyek / Kolega',
    organization: 'Instansi / Kelompok Studi',
    isPlaceholder: true,
  },
];

export const defaultCvData: CvData = {
  fullName: 'Salwa Jihan Aulia',
  headline: 'Mahasiswa Sistem Informasi',
  location: 'Cilacap, Jawa Tengah',
  email: 'salwajihanaulia2@gmail.com',
  phone: '+62 831-6958-0604',
  instagram: 'instagram.com/squel_sytr',
  summary:
    'Mahasiswa S1 Sistem Informasi di Universitas Komputama Cilacap dengan latar belakang vokasi Akuntansi dari SMKN Karangpucung. Memiliki perpaduan keahlian yang kuat antara ketelitian analisis keuangan dan pemikiran sistemik di bidang sistem informasi.',
  careerObjective:
    'Berkomitmen untuk terus berkembang dalam perancangan sistem informasi bisnis, tata kelola data, dan rekayasa perangkat lunak.',
  education: [
    {
      id: 'edu-1',
      institution: 'Universitas Komputama Cilacap',
      program: 'S1 Sistem Informasi',
      period: '2026 - Sekarang',
      highlights:
        'Mahasiswa Sistem Informasi A · Fokus pada sistem informasi bisnis, pemrograman dasar, struktur data, serta penerapan nilai IDEAL.',
    },
    {
      id: 'edu-2',
      institution: 'SMKN Karangpucung',
      program: 'Jurusan Akuntansi',
      period: '3 Tahun',
      highlights:
        'Studi Keahlian Akuntansi: penyusunan laporan keuangan, pembukuan jurnal umum, rekonsiliasi, serta audit data finansial menggunakan spreadsheet.',
    },
    {
      id: 'edu-3',
      institution: 'SMPN Cimanggu 1',
      program: 'Pendidikan Menengah Pertama',
      period: '3 Tahun',
      highlights: 'Menyelesaikan pendidikan menengah pertama di Cimanggu, Cilacap.',
    },
    {
      id: 'edu-4',
      institution: 'SDN Bantarpanjang 05',
      program: 'Pendidikan Dasar',
      period: '6 Tahun',
      highlights: 'Menyelesaikan pendidikan sekolah dasar di Bantarpanjang.',
    },
    {
      id: 'edu-5',
      institution: 'TK Al-Muslimun',
      program: 'Pendidikan Anak Usia Dini',
      period: '2 Tahun',
      highlights: 'Pendidikan taman kanak-kanak.',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Universitas Komputama Cilacap',
      context: 'Mahasiswa Sistem Informasi A',
      period: '2026 - Sekarang',
      role: 'Mahasiswa S1 Sistem Informasi',
      points: [
        'Fokus pada perancangan sistem informasi bisnis, pemrograman dasar, dan struktur data.',
        'Mengembangkan kemampuan logika komputasional dan bahasa Inggris akademik profesional.',
      ],
    },
    {
      id: 'proj-2',
      title: 'SMKN Karangpucung',
      context: 'Studi Keahlian Akuntansi (3 Tahun)',
      period: '3 Tahun',
      role: 'Siswa Vokasi Akuntansi',
      points: [
        'Menyusun laporan keuangan, pembukuan jurnal umum, dan rekonsiliasi.',
        'Mengoperasikan aplikasi pengolah angka (spreadsheet) untuk audit dan pengolahan data finansial.',
        'Melatih kerapian, ketelitian, dan tanggung jawab terhadap verifikasi data.',
      ],
    },
    {
      id: 'proj-3',
      title: 'Pengembangan Diri & Keahlian Digital',
      context: 'Sistem Informasi Akuntansi (SIA)',
      period: '2026',
      role: 'Pengembangan Kompetensi',
      points: [
        'Integrasi pemahaman proses bisnis akuntansi ke dalam alur kerja aplikasi digital.',
        'Penerapan konsep adaptif dan kepemimpinan sesuai nilai IDEAL Universitas Komputama.',
      ],
    },
    {
      id: 'proj-pkl',
      title: 'KSP Surya Mandiri — Praktik Kerja Lapangan (PKL)',
      context: 'Konsentrasi Keahlian Akuntansi',
      period: 'Jul – Nov 2025',
      role: 'Peserta PKL Bidang Akuntansi',
      points: [
        'Menyelesaikan program Praktik Kerja Lapangan selama 4 bulan di KSP Surya Mandiri.',
        'Mempraktikkan pencatatan transaksi, verifikasi dokumen, dan administrasi keuangan koperasi.',
      ],
    },
  ],
  extras: [
    {
      id: 'ext-bnsp',
      title: 'Sertifikat Kompetensi Teknisi Akuntansi (Klaster SAK ETAP)',
      organization: 'Badan Nasional Sertifikasi Profesi (BNSP) · No. 69200 3313 0062646 2025',
      period: 'Des 2025',
      description:
        'Tersertifikasi kompeten secara nasional dalam Klaster Penyusunan Laporan Keuangan Berbasis SAK ETAP (berlaku 3 tahun).',
    },
    {
      id: 'ext-toeic',
      title: 'TOEIC Prediction Test — Skor Total 430 (Listening 140 · Reading 290)',
      organization: 'American English Course · No. 482/AMEC/II/2026',
      period: 'Feb 2026',
      description:
        'Sertifikat pencapaian kemampuan Bahasa Inggris uji prediksi TOEIC yang dilaksanakan di SMK Negeri Karangpucung.',
    },
    {
      id: 'ext-osis',
      title: 'Anggota OSIS SMK Negeri Karangpucung (Predikat A / Amat Baik)',
      organization: 'OSIS SMKN Karangpucung · No. 420/OSIS/SMKNEKA/II/2026',
      period: '2024 – 2025',
      description:
        'Aktif dalam kepengurusan OSIS serta menjadi Panitia MPLS (Jul 2024) dan Panitia Pelepasan & Wisuda Kelas XII Angkatan 18 (Mei 2024).',
    },
    {
      id: 'ext-1',
      title: 'Makalah & Presentasi Manajemen Informasi Islam',
      organization: 'Pendidikan Agama · Universitas Komputama Cilacap',
      period: '2026',
      description:
        'Menyusun makalah ilmiah lengkap dan slide presentasi bersama rekan mengenai pengelolaan informasi beretika berdasarkan prinsip Tabayyun, Amanah, Shiddiq, dan Fathanah.',
    },
    {
      id: 'ext-lddk',
      title: 'Latihan Dasar Disiplin Korps (LDDK) — Hasil Baik & Pramuka / Karate BKC',
      organization: 'Kodim 0703/Cilacap · FORKI BKC · Pramuka SMKN Karangpucung',
      period: '2023 – 2024',
      description:
        'Mengikuti pembinaan kedisiplinan dan kepemimpinan LDDK Kodim 0703/Cilacap (2023), Evaluasi BKC (2024), dan Penerimaan Tamu Ambalan (2023).',
    },
  ],
  hardSkills: [
    'Akuntansi & Pembukuan (Sertifikasi BNSP SAK ETAP)',
    'Analisis Data Logis',
    'Pengolahan Data Excel / Spreadsheet',
    'Perancangan Alur Sistem (SIA)',
    'Komunikasi & Kerja Sama Tim',
  ],
  softSkills: [
    'Ketelitian & Kerapian Verifikasi Data',
    'Berpikir Sistemik & Logika Komputasional',
    'Adaptif & Kepemimpinan (Nilai IDEAL & OSIS)',
    'Kedisiplinan & Kerja Sama Tim',
  ],
  tools: [
    'Microsoft Excel / Spreadsheet',
    'Penyusunan Laporan Keuangan SAK ETAP',
    'Perancangan Alur Sistem Digital',
    'Pemrograman Dasar & Struktur Data',
  ],
  languages: [
    { name: 'Bahasa Indonesia', level: 'Aktif (Penutur Asli)' },
    { name: 'Bahasa Inggris', level: 'TOEIC Prediction 430 (AMEC, Feb 2026) · Akademik Profesional' },
  ],
};
