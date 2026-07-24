import type { CertificationId } from '../../certifications/index'

export interface ProjectMedia {
  id: string
  type: 'image' | 'video'
  src: string
  thumbnail?: string
  title: string
  caption: string
  alt: string
  device?: 'desktop' | 'mobile' | 'dashboard' | 'brand'
  poster?: string
}

export interface ProjectDetail {
  slug: string
  title: string
  category: string
  type: string
  status: string
  year: number
  client: string
  summary: string
  description: string
  challenge: string
  solution: string
  result: string
  technologies: string[]
  features: string[]
  process: { title: string; description: string }[]
  metrics: { value: string; label: string }[]
  roadmap: { status: 'Atual' | 'Próxima' | 'Planejada'; title: string; description: string }[]
  coverImage: string
  coverAlt: string
  gallery: ProjectMedia[]
  badges: string[]
  caseStudyUrl?: string
  demoUrl?: string
  githubUrl?: string
  related: string[]
  accent: string
  certifications: CertificationId[]
  lessons: string[]
}
