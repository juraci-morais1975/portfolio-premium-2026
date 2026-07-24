export type PortfolioStatus = 'Homologado' | 'Em evolução' | 'Operacional' | 'Em preparação'

export interface PortfolioProject {
  id: string
  number: string
  title: string
  category: string
  summary: string
  technologies: string[]
  highlights: string[]
  status: PortfolioStatus
  metric: string
  year: number
  client: string
  type: 'Produto oficial' | 'Projeto comercial' | 'Projeto autoral'
  featured?: boolean
  caseStudyUrl?: string
  projectUrl?: string
  githubUrl?: string
  icon: 'layers' | 'shopping' | 'mobile' | 'bot' | 'palette' | 'layout' | 'database' | 'rocket' | 'briefcase'
  accent: 'blue' | 'violet' | 'cyan' | 'pink' | 'indigo' | 'amber'
}
