import type { CertificationDefinition, CertificationId } from '../types/Certification'

export const certifications: Record<CertificationId, CertificationDefinition> = {
  'adryju-projeto-autoral': { title: 'Certificação AdryJu® de Projeto Autoral', description: 'Concedida a projetos desenvolvidos integralmente pela AdryJu.', icon: 'award', institutional: true },
  'adryju-portfolio-profissional': { title: 'Certificação AdryJu® de Portfólio Profissional', description: 'Indica que o projeto integra oficialmente o portfólio profissional da AdryJu.', icon: 'verified', institutional: true },
  'adryju-qualidade-desenvolvimento': { title: 'Certificação AdryJu® de Qualidade de Desenvolvimento', description: 'Reconhece a aplicação de padrões técnicos, visuais e de homologação definidos pela AdryJu.', icon: 'shield', institutional: true },
  'portfolio-verificado': { title: 'Portfólio Profissional Verificado', description: 'Conteúdo autoral demonstrável e documentado.', icon: 'verified' },
  'desenvolvedor-web': { title: 'Desenvolvedor de Aplicações Web', description: 'Projeto desenvolvido para execução em ambiente web responsivo.', icon: 'code' },
  'desenvolvedor-full-stack': { title: 'Desenvolvedor Full Stack', description: 'Solução com atuação integrada entre interface, regras de negócio e dados.', icon: 'layers' },
  'especialista-white-label': { title: 'Especialista em Soluções White Label', description: 'Arquitetura preparada para personalização e replicação comercial.', icon: 'sparkle' },
  'especialista-delivery': { title: 'Especialista em Aplicativos para Delivery', description: 'Solução voltada a operações de pedidos e atendimento de delivery.', icon: 'award' },
  'desenvolvedor-independente': { title: 'Desenvolvedor Independente', description: 'Projeto concebido e conduzido de forma independente.', icon: 'code' },
  'profissional-autonomo': { title: 'Profissional Autônomo de Desenvolvimento de Software', description: 'Trabalho profissional realizado com responsabilidade técnica própria.', icon: 'shield' },
  'portfolio-oficial': { title: 'Portfólio Oficial', description: 'Projeto integrante da coleção oficial AdryJu.', icon: 'verified' },
  'projetos-autorais': { title: 'Projetos Autorais', description: 'Concepção, identidade e desenvolvimento de autoria própria.', icon: 'sparkle' },
  'case-study-oficial': { title: 'Case Study Oficial', description: 'Processo, decisões e resultados documentados profissionalmente.', icon: 'layers' },
}

export const defaultProjectCertifications: CertificationId[] = [
  'adryju-projeto-autoral', 'adryju-portfolio-profissional', 'adryju-qualidade-desenvolvimento',
  'portfolio-verificado', 'desenvolvedor-web', 'desenvolvedor-independente', 'portfolio-oficial', 'projetos-autorais', 'case-study-oficial',
]
