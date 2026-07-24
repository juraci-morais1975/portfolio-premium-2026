export type CertificationId =
  | 'adryju-projeto-autoral'
  | 'adryju-portfolio-profissional'
  | 'adryju-qualidade-desenvolvimento'
  | 'portfolio-verificado'
  | 'desenvolvedor-web'
  | 'desenvolvedor-full-stack'
  | 'especialista-white-label'
  | 'especialista-delivery'
  | 'desenvolvedor-independente'
  | 'profissional-autonomo'
  | 'portfolio-oficial'
  | 'projetos-autorais'
  | 'case-study-oficial'

export interface CertificationDefinition {
  title: string
  description: string
  icon: 'award' | 'verified' | 'code' | 'layers' | 'shield' | 'sparkle'
  institutional?: boolean
}
