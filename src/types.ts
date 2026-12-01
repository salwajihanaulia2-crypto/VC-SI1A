export type ProjectCategory = 'Semua' | 'Sistem & Akuntansi' | 'Kajian Akademik' | 'Pengembangan Web';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  course: string;
  year: string;
  role: string;
  team: string;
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

export interface SkillItem {
  id: string;
  name: string;
  type: 'Teknis' | 'Nonteknis';
  levelLabel: string;
  proficiency: number; // visual indicator 0-100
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

export interface CvEducationItem {
  id: string;
  institution: string;
  program: string;
  period: string;
  highlights: string;
}

export interface CvProjectItem {
  id: string;
  title: string;
  context: string;
  period: string;
  role: string;
  points: string[];
}

export interface CvExtraItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface CvData {
  fullName: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  instagram: string;
  summary: string;
  careerObjective: string;
  education: CvEducationItem[];
  projects: CvProjectItem[];
  extras: CvExtraItem[];
  hardSkills: string[];
  softSkills: string[];
  tools: string[];
  languages: { name: string; level: string }[];
}
