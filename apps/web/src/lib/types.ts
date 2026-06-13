export type Locale = 'uk' | 'en';

export interface Localized {
  uk: string;
  en: string;
}

export interface Stat {
  value: string;
  label: Localized;
}

export interface SiteSettings {
  id: number;
  name: Localized;
  nick: string;
  role: Localized | null;
  tagline: Localized;
  about: Localized;
  badges: Localized[];
  stats: Stat[];
  location: Localized | null;
  email: string;
  github: string;
  linkedin: string;
  telegram: string;
  cvUrl: string;
}

export interface Skill {
  id: number;
  name: string;
  category: 'languages' | 'frameworks' | 'tools';
  order: number;
}

export interface Project {
  id: number;
  slug: string;
  title: Localized;
  summary: Localized;
  description: Localized;
  year: string;
  tech: string[];
  githubUrl: string;
  demoUrl: string;
  coverImage: string;
  images: string[];
  featured: boolean;
  order: number;
}

export interface Experience {
  id: number;
  kind: 'work' | 'education';
  title: Localized;
  organization: Localized;
  period: string;
  description: Localized;
  order: number;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface SiteContent {
  settings: SiteSettings | null;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
}

export function loc(value: Localized | undefined | null, locale: Locale): string {
  if (!value) return '';
  return value[locale] || value.uk || value.en || '';
}
