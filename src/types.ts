export type ProjectCategory =
  | 'Semua'
  | 'Sistem Keuangan'
  | 'Analisis Data'
  | 'Pengembangan Web'
  | 'Kajian Akademik';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  course: string;
  year: string;
  role: string;
  team: string;
  tools: string[];
  isExampleTemplate?: boolean;
  image: string;
  objective: string;
  results: string;
  summary: string;
  details: {
    problemContext: string;
    deliverables: string[];
    impact: string;
    islamicPrinciples?: {
      name: string;
      arabic?: string;
      meaning: string;
      applicationInIT: string;
    }[];
  };
}

export type SkillCategory = 'Technical' | 'Accounting' | 'Soft';

export interface SkillItem {
  id: string;
  name: string;
  type: SkillCategory;
  description: string;
  evidence: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: 'Akademik' | 'Vokasi' | 'Pengembangan' | 'Magang / Organisasi';
  isEditableSlot?: boolean;
  image?: string;
  imageCaption?: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: 'Akademik' | 'Non-Akademik' | 'Sertifikat';
  description: string;
  credentialNumber?: string;
  validUntil?: string;
  pdfPage?: number;
  certificateImage?: string;
  isPlaceholder?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  organization: string;
  isPlaceholder?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  period: string;
  highlights: string;
  isPrimary?: boolean;
}
