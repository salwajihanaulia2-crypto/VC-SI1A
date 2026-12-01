import { SupportedLanguage } from './translations';
import { CvData } from '../types';
import { defaultCvData } from '../data/portfolioData';

export interface CvUiTranslation {
  subtitle: string;
  tabA4: string;
  tabPdf: string;
  editOpen: string;
  editClose: string;
  copyText: string;
  copied: string;
  printPdf: string;
  downloadOriginal: string;
  closeAria: string;
  cvStyleLabel: string;
  styleModern: string;
  styleAts: string;
  quickEditTitle: string;
  resetBtn: string;
  fullNamePlaceholder: string;
  headlinePlaceholder: string;
  phonePlaceholder: string;
  sectionProfile: string;
  sectionProjects: string;
  sectionAcademic: string;
  sectionEducation: string;
  sectionSkills: string;
  sectionLanguages: string;
  sectionSkillsLang: string;
  hardSkillsLabel: string;
  softSkillsLabel: string;
  languagesLabel: string;
  originalAlt: string;
  cvData: CvData;
}

export const cvTranslations: Record<SupportedLanguage, CvUiTranslation> = {
  id: {
    subtitle: 'Pilih pratinjau A4 interaktif (siap cetak) atau dokumen PDF asli',
    tabA4: 'CV Siap Cetak (A4)',
    tabPdf: 'PDF CV Asli',
    editOpen: 'Edit Ringkas',
    editClose: 'Tutup Edit',
    copyText: 'Salin Teks',
    copied: 'Tersalin',
    printPdf: 'Cetak / PDF',
    downloadOriginal: 'Unduh PDF Asli',
    closeAria: 'Tutup CV',
    cvStyleLabel: 'Gaya CV:',
    styleModern: 'Modern (Dengan Foto)',
    styleAts: 'ATS-Friendly (1 Kolom)',
    quickEditTitle: 'Edit Cepat Profil CV',
    resetBtn: 'Reset Bawaan',
    fullNamePlaceholder: 'Nama Lengkap',
    headlinePlaceholder: 'Profesi / Status',
    phonePlaceholder: 'Telepon',
    sectionProfile: 'Profil',
    sectionProjects: 'Fokus & Projek',
    sectionAcademic: 'Karya Akademik',
    sectionEducation: 'Pendidikan',
    sectionSkills: 'Kemampuan',
    sectionLanguages: 'Bahasa',
    sectionSkillsLang: 'Kemampuan & Bahasa',
    hardSkillsLabel: 'Kemampuan Utama:',
    softSkillsLabel: 'Soft Skills:',
    languagesLabel: 'Bahasa:',
    originalAlt: 'CV Profesional Salwa Jihan Aulia (PDF Asli)',
    cvData: defaultCvData,
  },
  en: {
    subtitle: 'Choose interactive A4 preview (print-ready) or original PDF document',
    tabA4: 'Print-Ready CV (A4)',
    tabPdf: 'Original PDF CV',
    editOpen: 'Quick Edit',
    editClose: 'Close Edit',
    copyText: 'Copy Text',
    copied: 'Copied',
    printPdf: 'Print / PDF',
    downloadOriginal: 'Download Original PDF',
    closeAria: 'Close CV',
    cvStyleLabel: 'CV Style:',
    styleModern: 'Modern (With Photo)',
    styleAts: 'ATS-Friendly (Single Column)',
    quickEditTitle: 'Quick CV Profile Editor',
    resetBtn: 'Reset Default',
    fullNamePlaceholder: 'Full Name',
    headlinePlaceholder: 'Role / Headline',
    phonePlaceholder: 'Phone',
    sectionProfile: 'Profile',
    sectionProjects: 'Focus & Projects',
    sectionAcademic: 'Academic Works',
    sectionEducation: 'Education',
    sectionSkills: 'Skills',
    sectionLanguages: 'Languages',
    sectionSkillsLang: 'Skills & Languages',
    hardSkillsLabel: 'Core Skills:',
    softSkillsLabel: 'Soft Skills:',
    languagesLabel: 'Languages:',
    originalAlt: 'Professional CV of Salwa Jihan Aulia (Original PDF)',
    cvData: {
      ...defaultCvData,
      headline: 'Information Systems Undergraduate · Accounting Vocational Foundation',
      location: 'Cilacap, Central Java, Indonesia',
      summary:
        'Information Systems undergraduate at Universitas Komputama Cilacap with a vocational Accounting background from SMKN Karangpucung. Combining financial bookkeeping accuracy with systemic thinking in information systems.',
      careerObjective:
        'Committed to growing in business information system design, structured data governance, and software engineering.',
      education: [
        {
          id: 'edu-1',
          institution: 'Universitas Komputama Cilacap',
          program: 'B.Sc. Information Systems',
          period: '2026 - Present',
          highlights:
            'Information Systems Class A · Focusing on business information systems, foundational programming, data structures, and IDEAL values.',
        },
        {
          id: 'edu-2',
          institution: 'SMKN Karangpucung',
          program: 'Accounting Major',
          period: '3 Years',
          highlights:
            'Vocational Accounting study: financial statements, general ledger entries, reconciliation, and spreadsheet financial auditing.',
        },
        {
          id: 'edu-3',
          institution: 'SMPN Cimanggu 1',
          program: 'Junior High School',
          period: '3 Years',
          highlights: 'Completed junior secondary education in Cimanggu, Cilacap.',
        },
        {
          id: 'edu-4',
          institution: 'SDN Bantarpanjang 05',
          program: 'Elementary School',
          period: '6 Years',
          highlights: 'Completed primary education in Bantarpanjang.',
        },
        {
          id: 'edu-5',
          institution: 'TK Al-Muslimun',
          program: 'Early Childhood Education',
          period: '2 Years',
          highlights: 'Kindergarten education.',
        },
      ],
      projects: [
        {
          id: 'proj-1',
          title: 'Universitas Komputama Cilacap',
          context: 'Information Systems Student A',
          period: '2026 - Present',
          role: 'Information Systems Undergraduate',
          points: [
            'Focusing on business information system design, programming fundamentals, and data structures.',
            'Developing computational logic and academic/professional English skills.',
          ],
        },
        {
          id: 'proj-2',
          title: 'SMKN Karangpucung',
          context: 'Vocational Accounting Study (3 Years)',
          period: '3 Years',
          role: 'Accounting Vocational Student',
          points: [
            'Prepared financial reports, general journals, and account reconciliations.',
            'Operated spreadsheet applications for financial data processing and auditing.',
            'Built strong neatness, accuracy, and accountability in data verification.',
          ],
        },
        {
          id: 'proj-3',
          title: 'Personal & Digital Systems Development',
          context: 'Accounting Information Systems (AIS)',
          period: '2026',
          role: 'Competency Development',
          points: [
            'Integrating accounting business processes into structured digital application workflows.',
            'Applying adaptive leadership aligned with Universitas Komputama IDEAL values.',
          ],
        },
        {
          id: 'proj-pkl',
          title: 'KSP Surya Mandiri — Field Work Internship (PKL)',
          context: 'Accounting Concentration',
          period: 'Jul – Nov 2025',
          role: 'Accounting Intern',
          points: [
            'Completed a 4-month Field Work Practice program at KSP Surya Mandiri.',
            'Practiced transaction recording, document verification, and cooperative financial administration.',
          ],
        },
      ],
      extras: [
        {
          id: 'ext-bnsp',
          title: 'Accounting Technician Competency Certificate (SAK ETAP Cluster)',
          organization: 'BNSP Indonesia · Reg. No. 69200 3313 0062646 2025',
          period: 'Dec 2025',
          description:
            'Nationally certified competent in Financial Statement Preparation based on SAK ETAP (valid for 3 years).',
        },
        {
          id: 'ext-toeic',
          title: 'TOEIC Prediction Test — Total Score 430 (Listening 140 · Reading 290)',
          organization: 'American English Course · No. 482/AMEC/II/2026',
          period: 'Feb 2026',
          description:
            'TOEIC prediction test proficiency certificate administered at SMK Negeri Karangpucung.',
        },
        {
          id: 'ext-osis',
          title: 'OSIS Student Council Member (Predicate A / Very Good)',
          organization: 'OSIS SMKN Karangpucung · No. 420/OSIS/SMKNEKA/II/2026',
          period: '2024 – 2025',
          description:
            'Active OSIS board member and committee member for MPLS (Jul 2024) and Class XII Batch 18 Graduation (May 2024).',
        },
        {
          id: 'ext-1',
          title: 'Islamic Information Management Paper & Presentation',
          organization: 'Religious Studies · Universitas Komputama Cilacap',
          period: '2026',
          description:
            'Authored academic paper and presentation slides on ethical data governance based on Tabayyun, Amanah, Shiddiq, and Fathanah.',
        },
        {
          id: 'ext-lddk',
          title: 'LDDK Discipline Training (Good) · Pramuka & BKC Karate',
          organization: 'Kodim 0703/Cilacap · FORKI BKC · Pramuka SMKN Karangpucung',
          period: '2023 – 2024',
          description:
            'Completed LDDK discipline and leadership training (2023), BKC Karate Evaluation (2024), and Pramuka Ambalan Induction (2023).',
        },
      ],
      hardSkills: [
        'Accounting & Bookkeeping (BNSP SAK ETAP Certified)',
        'Logical Data Analysis',
        'Excel / Spreadsheet Data Processing',
        'System Workflow Design (AIS)',
        'Communication & Teamwork',
      ],
      softSkills: [
        'Precision & Clean Data Verification',
        'Systemic Thinking & Computational Logic',
        'Adaptive & Leadership (IDEAL & OSIS)',
        'Discipline & Collaboration',
      ],
      languages: [
        { name: 'Indonesian', level: 'Native / Fluent' },
        { name: 'English', level: 'TOEIC Prediction 430 (AMEC, Feb 2026) · Academic' },
      ],
    },
  },
  ar: {
    subtitle: 'Ikhtar mu‘ayanah A4 at-tafa‘uliyyah al-jahizah li ath-thiba‘ah aw malaff PDF al-ashli',
    tabA4: 'Sirah Dzatiyyah (A4)',
    tabPdf: 'Malaff PDF al-Ashli',
    editOpen: 'Ta‘dil Sari‘',
    editClose: 'Ighlaq at-Ta‘dil',
    copyText: 'Naskh an-Nashsh',
    copied: 'Tamma an-Naskh',
    printPdf: 'Thiba‘ah / PDF',
    downloadOriginal: 'Tahmil PDF al-Ashli',
    closeAria: 'Ighlaq as-Sirah adz-Dzatiyyah',
    cvStyleLabel: 'Namath as-Sirah:',
    styleModern: '‘Ashri (Ma‘a ash-Shurah)',
    styleAts: 'Mutawafiq ma‘a ATS (‘Amud Wahid)',
    quickEditTitle: 'Muharrir Sari‘ li Malaff as-Sirah',
    resetBtn: 'I‘adah Ta‘yin',
    fullNamePlaceholder: 'Al-Ism al-Kamil',
    headlinePlaceholder: 'At-Takhashshush / Al-Musamma',
    phonePlaceholder: 'Raqm al-Hatif',
    sectionProfile: 'Al-Malaff asy-Syakhshi',
    sectionProjects: 'At-Tarkiz wa al-Masyari‘',
    sectionAcademic: 'Al-A‘mal al-Akadimiyyah',
    sectionEducation: 'At-Ta‘lim',
    sectionSkills: 'Al-Maharat',
    sectionLanguages: 'Al-Lughat',
    sectionSkillsLang: 'Al-Maharat wa al-Lughat',
    hardSkillsLabel: 'Al-Maharat al-Asasiyyah:',
    softSkillsLabel: 'Al-Maharat asy-Syakhshiyyah:',
    languagesLabel: 'Al-Lughat:',
    originalAlt: 'As-Sirah adz-Dzatiyyah al-Mihaniyyah li Salwa Jihan Aulia (PDF al-Ashli)',
    cvData: {
      ...defaultCvData,
      headline: 'Thalibah Bakaloriyus Nuzhum al-Ma‘lumat · Khalfiyyah Mihaniyyah fi al-Muhasabah',
      location: 'Cilacap, Jawa Tengah, Indonesia',
      summary:
        'Thalibah Bakaloriyus Nuzhum al-Ma‘lumat fi Universitas Komputama Cilacap bi khalfiyyah mihaniyyah fi al-muhasabah min SMKN Karangpucung. Tajma‘u bayna diqqah mask ad-dafatir al-maliyyah wa at-tafkir al-manhaji fi nuzhum al-ma‘lumat.',
      careerObjective:
        'Multazimah bi at-tathawwur al-mustamirr fi tashmim nuzhum al-ma‘lumat at-tijariyyah wa hawkamah al-bayanat al-munazzhamah wa handasah al-barmajiyyat.',
      education: [
        {
          id: 'edu-1',
          institution: 'Universitas Komputama Cilacap',
          program: 'Bakaloriyus Nuzhum al-Ma‘lumat',
          period: '2026 - Hatta al-An',
          highlights:
            'Qism Nuzhum al-Ma‘lumat (A) · At-tarkiz ‘ala nuzhum al-ma‘lumat at-tijariyyah, asasiyyat al-barmajah, hayakil al-bayanat, wa qiyam IDEAL.',
        },
        {
          id: 'edu-2',
          institution: 'SMKN Karangpucung',
          program: 'Takhashshush al-Muhasabah',
          period: '3 Sanawat',
          highlights:
            'Dirasah al-muhasabah al-mihaniyyah: al-qawa’im al-maliyyah, al-yawmiyyah al-‘ammah, at-taswiyat, wa tadqiq al-bayanat al-maliyyah ‘abra al-jadawil.',
        },
        {
          id: 'edu-3',
          institution: 'SMPN Cimanggu 1',
          program: 'Al-Marhalah al-I‘dadiyyah',
          period: '3 Sanawat',
          highlights: 'Itmam at-ta‘lim al-mutawassith fi Cimanggu, Cilacap.',
        },
        {
          id: 'edu-4',
          institution: 'SDN Bantarpanjang 05',
          program: 'Al-Marhalah al-Ibtida’iyyah',
          period: '6 Sanawat',
          highlights: 'Itmam at-ta‘lim al-asasi fi Bantarpanjang.',
        },
        {
          id: 'edu-5',
          institution: 'TK Al-Muslimun',
          program: 'Riyadh al-Athfal',
          period: 'Sanatan',
          highlights: 'Marhalah riyadh al-athfal.',
        },
      ],
      projects: [
        {
          id: 'proj-1',
          title: 'Universitas Komputama Cilacap',
          context: 'Thalibah Nuzhum al-Ma‘lumat (A)',
          period: '2026 - Hatta al-An',
          role: 'Thalibah Bakaloriyus Nuzhum al-Ma‘lumat',
          points: [
            'At-tarkiz ‘ala tashmim nuzhum al-ma‘lumat at-tijariyyah, asasiyyat al-barmajah, wa hayakil al-bayanat.',
            'Tathwir al-manthiq al-hasubi wa maharat al-lughah al-Injiliziyyah al-akadimiyyah wa al-mihaniyyah.',
          ],
        },
        {
          id: 'proj-2',
          title: 'SMKN Karangpucung',
          context: 'Ad-Dirasah al-Mihaniyyah fi al-Muhasabah (3 Sanawat)',
          period: '3 Sanawat',
          role: 'Thalibah Muhasabah Mihaniyyah',
          points: [
            'I‘dad al-qawa’im al-maliyyah wa dafatir al-yawmiyyah al-‘ammah wa at-taswiyat al-hisabiyyah.',
            'Istikhdam tathbiqat al-jadawil al-iliktruniyyah li mu‘alajah wa tadqiq al-bayanat al-maliyyah.',
            'Tarsikh ad-diqqah wa at-tanzhim wa al-mas’uliyyah fi at-tahaqquq min shihhah al-bayanat.',
          ],
        },
        {
          id: 'proj-3',
          title: 'Tathwir adz-Dzat wa al-Maharat ar-Raqmiyyah',
          context: 'Nuzhum al-Ma‘lumat al-Muhasabiyyah (SIA)',
          period: '2026',
          role: 'Tathwir al-Kafa’at',
          points: [
            'Damj ‘amaliyyat al-muhasabah at-tijariyyah dhimna masarat ‘amal at-tathbiqat ar-raqmiyyah.',
            'Tathbiq mabadi’ at-takayyuf wa al-qiyadah wifqa qiyam IDEAL fi Universitas Komputama.',
          ],
        },
        {
          id: 'proj-pkl',
          title: 'KSP Surya Mandiri — At-Tadrib al-Maydani (PKL)',
          context: 'Takhashshush al-Muhasabah',
          period: 'Yuliyu – Nufimbir 2025',
          role: 'Mutadarribah Muhasabah',
          points: [
            'Itmam barnamaj tadrib maydani li muddah 4 asyhur fi ta‘awuniyyah KSP Surya Mandiri.',
            'Mumarasah tasjil al-mu‘amalat wa at-tahaqquq min al-mustanadat wa al-idarah al-maliyyah at-ta‘awuniyyah.',
          ],
        },
      ],
      extras: [
        {
          id: 'ext-bnsp',
          title: 'Syahadah Kafa’ah Fanni Muhasabah (Mi‘yar SAK ETAP)',
          organization: 'BNSP Indonesia · Raqm 69200 3313 0062646 2025',
          period: 'Disimbir 2025',
          description:
            'Syahadah kafa’ah wathaniyyah fi i‘dad al-qawa’im al-maliyyah wifqa ma‘ayir SAK ETAP (sariyah li muddah 3 sanawat).',
        },
        {
          id: 'ext-toeic',
          title: 'Ikhtibar TOEIC at-Taqdiri — Ad-Darajah al-Kulliyyah 430 (Istima‘ 140 · Qira’ah 290)',
          organization: 'American English Course · Raqm 482/AMEC/II/2026',
          period: 'Fibrayir 2026',
          description:
            'Syahadah kafa’ah al-lughah al-Injiliziyyah min ikhtibar TOEIC al-mun‘aqid fi SMKN Karangpucung.',
        },
        {
          id: 'ext-osis',
          title: '‘Udhw Majlis ath-Thalabah OSIS (Taqdir Mumtaz A)',
          organization: 'OSIS SMKN Karangpucung · Raqm 420/OSIS/SMKNEKA/II/2026',
          period: '2024 – 2025',
          description:
            '‘Udhw nasyith fi majlis ath-thalabah wa lajnah at-tawjih MPLS (Yuliyu 2024) wa lajnah hafl at-takharruj li ad-duf‘ah 18 (Mayu 2024).',
        },
        {
          id: 'ext-1',
          title: 'Waraqah Bahtsiyyah wa ‘Ardh Taqdimi: Idarah al-Ma‘lumat fi al-Islam',
          organization: 'Ad-Dirasat ad-Diniyyah · Universitas Komputama Cilacap',
          period: '2026',
          description:
            'I‘dad bahts akadimi wa ‘ardh mar’i hawla hawkamah al-ma‘lumat al-akhlaqiyyah wifqa mabadi’ Tabayyun, Amanah, Shiddiq, wa Fathanah.',
        },
        {
          id: 'ext-lddk',
          title: 'At-Tadrib al-Asasi li al-Indhibath LDDK (Taqdir Jayyid) · Al-Kasysyafah wa al-Karate BKC',
          organization: 'Kodim 0703/Cilacap · FORKI BKC · Pramuka',
          period: '2023 – 2024',
          description:
            'Al-musyarakah fi tadrib al-indhibath wa al-qiyadah (2023), wa taqyim al-karate BKC (2024), wa nasyath al-kasysyafah (2023).',
        },
      ],
      hardSkills: [
        'Al-Muhasabah wa Mask ad-Dafatir (Mu‘tamad BNSP SAK ETAP)',
        'Tahlil al-Bayanat al-Manthiqi',
        'Mu‘alajah al-Bayanat ‘abra Excel / Al-Jadawil',
        'Tashmim Masarat ‘Amal Nuzhum al-Ma‘lumat al-Muhasabiyyah',
        'At-Tawashul wa al-‘Amal al-Jama‘i',
      ],
      softSkills: [
        'Ad-Diqqah wa at-Tartib fi at-Tahaqquq min al-Bayanat',
        'At-Tafkir al-Manhaji wa al-Manthiq al-Hasubi',
        'Al-Murunah wa al-Qiyadah (Qiyam IDEAL wa OSIS)',
        'Al-Indhibath wa at-Ta‘awun al-Mihani',
      ],
      languages: [
        { name: 'Al-Indunisiyyah', level: 'Al-Lughah al-Umm' },
        { name: 'Al-Injiliziyyah', level: 'TOEIC at-Taqdiri 430 (Fibrayir 2026) · Akadimiyyah' },
      ],
    },
  },
  zh: {
    subtitle: '请选择可打印的交互式 A4 简历预览或原始 PDF 文档',
    tabA4: '可打印简历 (A4)',
    tabPdf: '原始 PDF 简历',
    editOpen: '快速编辑',
    editClose: '关闭编辑',
    copyText: '复制文本',
    copied: '已复制',
    printPdf: '打印 / 导出 PDF',
    downloadOriginal: '下载原始 PDF',
    closeAria: '关闭简历',
    cvStyleLabel: '简历样式：',
    styleModern: '现代双栏（含照片）',
    styleAts: 'ATS 友好（单栏）',
    quickEditTitle: '简历信息快速编辑',
    resetBtn: '恢复默认',
    fullNamePlaceholder: '姓名',
    headlinePlaceholder: '专业 / 头衔',
    phonePlaceholder: '联系电话',
    sectionProfile: '个人简介',
    sectionProjects: '专业方向与项目',
    sectionAcademic: '学术成果与证书',
    sectionEducation: '教育背景',
    sectionSkills: '核心技能',
    sectionLanguages: '语言能力',
    sectionSkillsLang: '技能与语言',
    hardSkillsLabel: '专业技能：',
    softSkillsLabel: '软技能：',
    languagesLabel: '语言能力：',
    originalAlt: 'Salwa Jihan Aulia 专业简历（原始 PDF）',
    cvData: {
      ...defaultCvData,
      headline: '信息系统本科在读 · 会计职业教育背景',
      location: '印度尼西亚 中爪哇省 芝拉扎',
      summary:
        '就读于 Universitas Komputama Cilacap 信息系统本科专业，拥有 SMKN Karangpucung 会计职业教育功底。将严谨的财务记账核算能力与信息系统的结构化思维有机融合。',
      careerObjective:
        '致力于在商业信息系统设计、结构化数据治理与软件工程领域持续深耕成长。',
      education: [
        {
          id: 'edu-1',
          institution: 'Universitas Komputama Cilacap',
          program: '信息系统学士 (S1)',
          period: '2026年 - 至今',
          highlights:
            '信息系统 A 班 · 专注商业信息系统、编程基础、数据结构以及 IDEAL 校园价值观。',
        },
        {
          id: 'edu-2',
          institution: 'SMKN Karangpucung',
          program: '会计专业',
          period: '3年制',
          highlights:
            '会计专业课程：财务报表编制、普通日记账、账目核对以及基于电子表格的财务数据审计。',
        },
        {
          id: 'edu-3',
          institution: 'SMPN Cimanggu 1',
          program: '初级中学',
          period: '3年制',
          highlights: '于芝拉扎县 Cimanggu 完成初中阶段学业。',
        },
        {
          id: 'edu-4',
          institution: 'SDN Bantarpanjang 05',
          program: '小学教育',
          period: '6年制',
          highlights: '于 Bantarpanjang 完成小学教育。',
        },
        {
          id: 'edu-5',
          institution: 'TK Al-Muslimun',
          program: '学前教育',
          period: '2年制',
          highlights: '完成幼儿园学前教育。',
        },
      ],
      projects: [
        {
          id: 'proj-1',
          title: 'Universitas Komputama Cilacap',
          context: '信息系统本科 A 班',
          period: '2026年 - 至今',
          role: '信息系统本科生',
          points: [
            '主攻商业信息系统架构设计、基础编程与数据结构。',
            '持续锻炼计算思维逻辑以及学术与职场专业英语能力。',
          ],
        },
        {
          id: 'proj-2',
          title: 'SMKN Karangpucung',
          context: '会计职业课程学习（3年制）',
          period: '3年制',
          role: '会计专业学生',
          points: [
            '编制各类财务报表、普通日记账簿及银行/账目对账单。',
            '熟练运用电子表格软件进行财务数据处理与核查审计。',
            '培养高度严谨、整洁规范的数据核验与责任意识。',
          ],
        },
        {
          id: 'proj-3',
          title: '自我提升与数字技能实践',
          context: '会计信息系统 (AIS)',
          period: '2026年',
          role: '专业能力拓展',
          points: [
            '将传统会计业务流程整合转化为数字化软件工作流。',
            '践行 Universitas Komputama 的 IDEAL 适应力与领导力规范。',
          ],
        },
        {
          id: 'proj-pkl',
          title: 'KSP Surya Mandiri — 实地专业实习 (PKL)',
          context: '会计专业方向',
          period: '2025年7月 – 11月',
          role: '会计实习生',
          points: [
            '在 KSP Surya Mandiri 合作社圆满完成为期4个月的实地专业实习。',
            '实操日常交易记账、原始单据核验与合作社财务行政事务。',
          ],
        },
      ],
      extras: [
        {
          id: 'ext-bnsp',
          title: '国家会计技术员职业能力证书（SAK ETAP 专项）',
          organization: '印尼国家职业认证局 BNSP · 编号 69200 3313 0062646 2025',
          period: '2025年12月',
          description:
            '获得国家级 SAK ETAP 财务报表编制能力认证（有效期3年）。',
        },
        {
          id: 'ext-toeic',
          title: 'TOEIC Prediction 英语考试 — 总分 430（听力 140 · 阅读 290）',
          organization: 'American English Course · 编号 482/AMEC/II/2026',
          period: '2026年2月',
          description:
            '于 SMK Negeri Karangpucung 参加 TOEIC 预测考试所获英语水平证明。',
        },
        {
          id: 'ext-osis',
          title: '校学生会 OSIS 成员（评定等级 A / 优秀）',
          organization: 'OSIS SMKN Karangpucung · 编号 420/OSIS/SMKNEKA/II/2026',
          period: '2024 – 2025届',
          description:
            '积极参与学生会工作，并担任 MPLS 新生迎新（2024年7月）及高三第18届毕业典礼（2024年5月）筹委会成员。',
        },
        {
          id: 'ext-1',
          title: '《伊斯兰信息管理》学术论文与演示汇报',
          organization: '宗教教育课程 · Universitas Komputama Cilacap',
          period: '2026年',
          description:
            '合作撰写学术论文并制作演示文稿，探讨基于 Tabayyun、Amanah、Shiddiq 与 Fathanah 的数据伦理治理。',
        },
        {
          id: 'ext-lddk',
          title: '基础纪律训练 LDDK（良）· 童子军与 BKC 空手道',
          organization: 'Kodim 0703/Cilacap · FORKI BKC · Pramuka',
          period: '2023 – 2024年',
          description:
            '完成 LDDK 军姿纪律训练（2023年）、BKC 空手道考核（2024年）及童子军新成员入团活动（2023年）。',
        },
      ],
      hardSkills: [
        '财务会计与簿记（BNSP SAK ETAP 认证）',
        '逻辑数据分析',
        'Excel / 电子表格数据处理',
        '系统工作流设计 (SIA)',
        '沟通协作与团队执行',
      ],
      softSkills: [
        '严谨细致与数据核验',
        '系统思维与计算逻辑',
        '适应力与领导力（IDEAL 与 OSIS）',
        '高度自律与团队协作',
      ],
      languages: [
        { name: '印度尼西亚语', level: '母语（流利）' },
        { name: '英语', level: 'TOEIC Prediction 430（2026年2月）· 学术应用' },
      ],
    },
  },
  ja: {
    subtitle: '印刷対応のインタラクティブA4履歴書または原本PDFを選択してください',
    tabA4: '印刷用履歴書 (A4)',
    tabPdf: '原本PDF履歴書',
    editOpen: '簡易編集',
    editClose: '編集を閉じる',
    copyText: 'テキストをコピー',
    copied: 'コピー済み',
    printPdf: '印刷 / PDF',
    downloadOriginal: '原本PDFをダウンロード',
    closeAria: '履歴書を閉じる',
    cvStyleLabel: 'スタイル:',
    styleModern: 'モダン（写真付き）',
    styleAts: 'ATS対応（1カラム）',
    quickEditTitle: '履歴書プロフィール簡易編集',
    resetBtn: '初期値に戻す',
    fullNamePlaceholder: '氏名',
    headlinePlaceholder: '肩書き / ステータス',
    phonePlaceholder: '電話番号',
    sectionProfile: 'プロフィール',
    sectionProjects: '重点分野・プロジェクト',
    sectionAcademic: '学術・資格実績',
    sectionEducation: '学歴',
    sectionSkills: 'スキル',
    sectionLanguages: '言語',
    sectionSkillsLang: 'スキル・言語',
    hardSkillsLabel: '専門スキル:',
    softSkillsLabel: 'ソフトスキル:',
    languagesLabel: '言語:',
    originalAlt: 'Salwa Jihan Aulia 公式履歴書（原本PDF）',
    cvData: {
      ...defaultCvData,
      headline: '情報システム学科 学士課程 · 会計専門課程出身',
      location: 'インドネシア・中部ジャワ州チラチャップ',
      summary:
        'SMKN Karangpucung（会計専攻）で培った財務会計の正確さと、Universitas Komputama Cilacap 情報システム学科でのシステム思考を融合する学生です。',
      careerObjective:
        'ビジネス情報システム設計、構造化データガバナンス、ソフトウェア開発の分野で継続的に成長することを目指しています。',
      education: [
        {
          id: 'edu-1',
          institution: 'Universitas Komputama Cilacap',
          program: '情報システム学科（学士）',
          period: '2026年 - 現在',
          highlights:
            '情報システムAクラス · ビジネス情報システム、プログラミング基礎、データ構造、IDEAL価値観を専攻。',
        },
        {
          id: 'edu-2',
          institution: 'SMKN Karangpucung',
          program: '会計専攻',
          period: '3年間',
          highlights:
            '財務諸表作成、総勘定元帳記帳、勘定照合、スプレッドシートを用いた財務データ監査を修得。',
        },
        {
          id: 'edu-3',
          institution: 'SMPN Cimanggu 1',
          program: '中学校',
          period: '3年間',
          highlights: 'チラチャップ県チマングにて中学校課程を修了。',
        },
        {
          id: 'edu-4',
          institution: 'SDN Bantarpanjang 05',
          program: '小学校',
          period: '6年間',
          highlights: 'バンタルパンジャンにて初等教育を修了。',
        },
        {
          id: 'edu-5',
          institution: 'TK Al-Muslimun',
          program: '幼稚園',
          period: '2年間',
          highlights: '幼児教育課程を修了。',
        },
      ],
      projects: [
        {
          id: 'proj-1',
          title: 'Universitas Komputama Cilacap',
          context: '情報システム学科 Aクラス',
          period: '2026年 - 現在',
          role: '情報システム学部生',
          points: [
            'ビジネス情報システム設計、プログラミング基礎、データ構造を重点的に学習。',
            '計算論的思考と学術・実務向けの英語力を強化。',
          ],
        },
        {
          id: 'proj-2',
          title: 'SMKN Karangpucung',
          context: '職業高校 会計専攻（3年間）',
          period: '3年間',
          role: '会計専攻生',
          points: [
            '財務諸表、仕訳帳記帳、および勘定照合業務を実施。',
            'スプレッドシートを用いた財務データ処理と監査を習得。',
            'データ検証における正確性・整然性・責任感を養成。',
          ],
        },
        {
          id: 'proj-3',
          title: '自己研鑽・デジタル業務設計',
          context: '会計情報システム (AIS)',
          period: '2026年',
          role: 'コンピテンシー開発',
          points: [
            '会計業務プロセスをデジタルアプリケーションのワークフローへ統合設計。',
            'Universitas Komputama の IDEAL 規範に基づく適応的リーダーシップの実践。',
          ],
        },
        {
          id: 'proj-pkl',
          title: 'KSP Surya Mandiri — 実務インターンシップ (PKL)',
          context: '会計専門課程',
          period: '2025年7月 – 11月',
          role: '会計インターン',
          points: [
            'KSP Surya Mandiri にて4ヶ月間の実務研修を修了。',
            '取引記帳、証憑確認、協同組合の財務事務実務を担当。',
          ],
        },
      ],
      extras: [
        {
          id: 'ext-bnsp',
          title: '国家会計技術者資格 (BNSP SAK ETAP クラスター)',
          organization: 'インドネシア国家職業資格認証機関 BNSP · 登録番号 69200 3313 0062646 2025',
          period: '2025年12月',
          description:
            'SAK ETAP 準拠の財務諸表作成における国家実務能力認定を取得（有効期間3年）。',
        },
        {
          id: 'ext-toeic',
          title: 'TOEIC Prediction Test — 総合スコア 430 (L 140 · R 290)',
          organization: 'American English Course · 番号 482/AMEC/II/2026',
          period: '2026年2月',
          description:
            'SMK Negeri Karangpucung にて実施された TOEIC 模擬試験の成績証明書。',
        },
        {
          id: 'ext-osis',
          title: '生徒会 OSIS 役員（評価 A / 優秀）',
          organization: 'OSIS SMKN Karangpucung · 番号 420/OSIS/SMKNEKA/II/2026',
          period: '2024 – 2025年',
          description:
            '生徒会運営に加え、新入生オリエンテーション(2024年7月)および第18期卒業式実行委員(2024年5月)を担当。',
        },
        {
          id: 'ext-1',
          title: 'イスラム情報マネジメント 学術論文・プレゼンテーション',
          organization: '宗教教育課程 · Universitas Komputama Cilacap',
          period: '2026年',
          description:
            'タバイユン・アマーナ・シディク・ファタナの倫理原則に基づくデータガバナンス研究を発表。',
        },
        {
          id: 'ext-lddk',
          title: '基礎規律訓練 LDDK（評価：良）· ボーイスカウト・BKC空手',
          organization: 'Kodim 0703/Cilacap · FORKI BKC · Pramuka',
          period: '2023 – 2024年',
          description:
            '軍管区LDDK規律訓練(2023年)、BKC空手審査(2024年)、スカウト入団行事(2023年)を修了。',
        },
      ],
      hardSkills: [
        '財務会計・簿記 (BNSP SAK ETAP 認定)',
        '論理的データ分析',
        'Excel / スプレッドシート処理',
        '会計情報システム (AIS) フロー設計',
        'コミュニケーション・チーム協働',
      ],
      softSkills: [
        'データ検証の正確性と整然さ',
        'システム思考・計算論的論理',
        '適応力とリーダーシップ (IDEAL / OSIS)',
        '規律性と協調性',
      ],
      languages: [
        { name: 'インドネシア語', level: 'ネイティブ（母語）' },
        { name: '英語', level: 'TOEIC Prediction 430 (2026年2月) · 学術レベル' },
      ],
    },
  },
};
