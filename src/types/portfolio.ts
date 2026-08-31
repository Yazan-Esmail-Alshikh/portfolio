export interface MeterStat {
  value: string;
  label: string;
  height: number;
}

export interface HeroData {
  name: string;
  title: string;
  statusText: string;
  availableForWork: boolean;
  heroTitle: string;
  heroBio: string;
  email: string;
  phone: string;
  cvUrl: string;
  avatar?: string | null;
  meterStats: MeterStat[];
}

export interface ProjectItem {
  id: string;
  name: string;
  sub: string;
  desc: string;
  stack: string[];
  googlePlay?: string | null;
  appStore?: string | null;
  githubUrl?: string | null;
  liveUrl?: string | null;
  image?: string | null; // Base64 data URL or HTTP image link
  visible: boolean;
  order: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  scope: string;
  bullets: string[];
  stack: string[];
  current: boolean;
  visible: boolean;
  order: number;
}

export interface SkillGroup {
  id: string;
  group: string;
  items: string[];
  visible: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
}

export interface LanguageItem {
  id: string;
  lang: string;
  level: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  text: string;
  avatar?: string | null;
  rating: number; // 1-5
  visible: boolean;
}

export interface PortfolioData {
  hero: HeroData;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  skillGroups: SkillGroup[];
  education: EducationItem[];
  languages: LanguageItem[];
  testimonials: TestimonialItem[];
  lastUpdated?: string;
}
