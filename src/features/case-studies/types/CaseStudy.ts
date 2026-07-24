export type CaseStudyStatus =
  | "draft"
  | "in-development"
  | "published"
  | "archived";

export interface CaseStudySeo {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  keywords?: string[];
}

export interface CaseStudyMetric {
  label: string;
  value: string;
  description?: string;
}

export interface CaseStudyLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface CaseStudySection {
  id: string;
  title: string;
  description?: string;
  image?: string;
  items?: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  category: string;
  year: number;
  status: CaseStudyStatus;
  featured: boolean;
  coverImage?: string;
  logoImage?: string;
  technologies: string[];
  services: string[];
  metrics: CaseStudyMetric[];
  sections: CaseStudySection[];
  links: CaseStudyLink[];
  seo: CaseStudySeo;
}