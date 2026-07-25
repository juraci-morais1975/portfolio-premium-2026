import { portfolioProjects } from '../../portfolio/data/portfolioProjects'
import type { ProjectDetail } from '../types/ProjectDetail'
import { defaultProjectCertifications, type CertificationId } from '../../certifications/index'

const process = [
  { title: 'Pesquisa e diagnóstico', description: 'Levantamento do contexto, público, objetivos e requisitos reais do produto.' },
  { title: 'Planejamento e arquitetura', description: 'Definição de módulos, fluxos, estrutura de dados e estratégia de evolução.' },
  { title: 'UX e interface', description: 'Construção da experiência, hierarquia visual e componentes responsivos.' },
  { title: 'Desenvolvimento', description: 'Implementação modular com foco em manutenção, segurança e escalabilidade.' },
  { title: 'Testes e homologação', description: 'Validação funcional, visual e técnica antes da entrega oficial.' },
]

const overrides: Record<string, Partial<ProjectDetail>> = {
  'white-label-premium': {
    description: 'Plataforma white label completa criada para transformar uma única base tecnológica em soluções comerciais personalizadas para diferentes nichos.',
    challenge: 'Concentrar administração, CRM, personalização, catálogo, pedidos e demonstrações sem comprometer a organização do produto.',
    solution: 'Arquitetura modular com áreas comerciais, administrativas e operacionais separadas, mantendo identidade visual unificada.',
    result: 'Uma plataforma robusta, reutilizável e preparada para atender diferentes modelos de negócio.',
    features: ['Aplicativos multi-nicho', 'Painel administrativo', 'CRM comercial', 'Personalização visual', 'Gestão de pedidos', 'Central de demonstrações'],
    metrics: [{ value: 'Multi', label: 'Nichos atendidos' }, { value: 'CRM', label: 'Gestão comercial' }, { value: '100%', label: 'Arquitetura autoral' }, { value: '2026', label: 'Versão oficial' }],
    roadmap: [{ status: 'Atual', title: 'Plataforma homologada', description: 'Base funcional completa e validada.' }, { status: 'Próxima', title: 'Portal do cliente', description: 'Autonomia para personalização e implantação.' }, { status: 'Planejada', title: 'Escala SaaS', description: 'Evolução para operação com múltiplos clientes.' }],
  },
  'white-label-economy': {
    description: 'Versão comercial enxuta do ecossistema white label, criada para implantação rápida e venda acessível a pequenos negócios.',
    challenge: 'Reduzir complexidade sem perder a experiência premium e os recursos essenciais de um aplicativo de delivery.',
    solution: 'Base compacta com demos reais, planos objetivos, CRM e fluxo de pedidos integrado.',
    result: 'Produto de entrada mais simples de vender, implantar e manter.',
    features: ['Demos de pizzaria', 'Demo de hamburgueria', 'Demo de marmitaria', 'Demo de confeitaria', 'Checkout por WhatsApp', 'Painel de pedidos'],
  },
  'bot-comercial-ia': {
    description: 'Solução de automação comercial criada para organizar atendimentos, responder clientes e apoiar processos de venda.',
    challenge: 'Reduzir o trabalho manual em conversas repetitivas sem perder contexto e qualidade no atendimento.',
    solution: 'Estrutura modular preparada para fluxos, integrações, respostas inteligentes e evolução por módulos.',
    result: 'Bot funcional com potencial de comercialização para diferentes empresas e segmentos.',
    features: ['Atendimento automatizado', 'Fluxos comerciais', 'Respostas inteligentes', 'Integração com WhatsApp', 'Organização de contatos', 'Módulos personalizáveis'],
  },
  'mobilidade-urbana-mvp': {
    description: 'MVP de mobilidade urbana criado para demonstrar, de forma funcional, a jornada completa entre passageiro e motorista em uma plataforma inspirada em aplicativos como Uber e 99.',
    challenge: 'Organizar em uma única experiência o cadastro, mapa, solicitação de corrida, estimativa de valor, aceite do motorista, acompanhamento em tempo real e encerramento da viagem.',
    solution: 'Arquitetura dividida entre passageiro e motorista, com rotas no mapa, estados claros da corrida, cálculo estimado e fluxo simulado de pagamento para apresentação comercial e estudo de caso.',
    result: 'Uma demonstração profissional, responsiva e preparada para evoluir para integrações reais de geolocalização, pagamentos, notificações e gestão operacional.',
    features: ['Cadastro e login', 'Mapa com geolocalização', 'Solicitação de corrida', 'Estimativa de valor', 'Acompanhamento do motorista', 'Aceite e finalização da corrida', 'Painel do motorista', 'Pagamento simulado'],
    metrics: [{ value: '2', label: 'Perfis de operação' }, { value: '8', label: 'Recursos principais' }, { value: 'MVP', label: 'Modelo funcional' }, { value: '2026', label: 'Versão do projeto' }],
    roadmap: [{ status: 'Atual', title: 'MVP documentado', description: 'Escopo funcional definido e apresentado no portfólio.' }, { status: 'Próxima', title: 'Protótipo navegável', description: 'Telas reais para passageiro, motorista e acompanhamento da corrida.' }, { status: 'Planejada', title: 'Integrações de produção', description: 'Mapas, pagamentos, notificações, backend e publicação mobile.' }],
    lessons: ['Separar claramente os estados da corrida torna a experiência previsível.', 'Mapas e geolocalização exigem tratamento cuidadoso de permissões e falhas.', 'Um MVP bem definido valida o conceito antes de investimentos em uma infraestrutura de produção.'],
  },
  'portfolio-premium-2026': {
    description: 'Portfólio institucional criado como vitrine profissional de produtos, projetos, estudos de caso e identidade da marca.',
    challenge: 'Apresentar muitos projetos diferentes sem criar uma experiência confusa ou difícil de manter.',
    solution: 'Design system próprio, catálogo dinâmico e páginas individuais geradas por dados.',
    result: 'Uma plataforma escalável que cresce sem duplicação de páginas ou perda de consistência.',
    features: ['Showcase pesquisável', 'Páginas dinâmicas', 'Case Studies', 'Brand Book', 'Navegação global', 'SEO por projeto'],
  },
}


const premiumVisualProjects = new Set([
  'white-label-premium',
  'white-label-economy',
  'adriju-utilidades',
  'mobilidade-urbana-mvp',
  'portfolio-premium-2026',
  'zanchetta-marmitaria',
  'landing-pages-premium',
])

function visualExtension(slug: string) {
  return premiumVisualProjects.has(slug) ? 'webp' : 'svg'
}

function createGallery(slug: string, title: string) {
  const base = `/images/projects/${slug}`
  const extension = visualExtension(slug)
  return [
    { id: `${slug}-overview`, type: 'image' as const, src: `${base}/desktop-01.${extension}`, thumbnail: `${base}/desktop-01.${extension}`, title: 'Visão principal', caption: `Apresentação central de ${title}, com hierarquia visual e experiência premium.`, alt: `Tela principal do projeto ${title}`, device: 'desktop' as const },
    { id: `${slug}-dashboard`, type: 'image' as const, src: `${base}/dashboard.${extension}`, thumbnail: `${base}/dashboard.${extension}`, title: 'Painel e recursos', caption: 'Organização dos módulos, indicadores e principais recursos do produto.', alt: `Painel de recursos do projeto ${title}`, device: 'dashboard' as const },
    { id: `${slug}-responsive`, type: 'image' as const, src: `${base}/mobile.${extension}`, thumbnail: `${base}/mobile.${extension}`, title: 'Experiência responsiva', caption: 'Interface adaptada para navegação eficiente em dispositivos móveis.', alt: `Versão mobile do projeto ${title}`, device: 'mobile' as const },
    { id: `${slug}-details`, type: 'image' as const, src: `${base}/details.${extension}`, thumbnail: `${base}/details.${extension}`, title: 'Detalhes do sistema', caption: 'Componentes, cards e fluxos apresentados com consistência visual.', alt: `Detalhes visuais do projeto ${title}`, device: 'desktop' as const },
  ]
}

function makeDetail(index: number): ProjectDetail {
  const project = portfolioProjects[index]
  const base: ProjectDetail = {
    slug: project.id,
    title: project.title,
    category: project.category,
    type: project.type,
    status: project.status,
    year: project.year,
    client: project.client,
    summary: project.summary,
    description: `${project.title} é uma solução desenvolvida com foco em experiência profissional, organização técnica e aplicação real.`,
    challenge: `Transformar requisitos comerciais em uma experiência clara, responsiva e preparada para evolução.`,
    solution: `Componentização, dados centralizados e uma arquitetura alinhada ao padrão visual e técnico da AdryJu.`,
    result: `Projeto organizado, funcional e preparado para apresentação profissional e próximas versões.`,
    technologies: project.technologies,
    features: project.highlights,
    process,
    metrics: [{ value: project.metric, label: 'Principal resultado' }, { value: String(project.year), label: 'Ano' }, { value: String(project.technologies.length), label: 'Áreas técnicas' }, { value: project.status, label: 'Status' }],
    roadmap: [{ status: 'Atual', title: project.status, description: 'Versão atual documentada no portfólio.' }, { status: 'Próxima', title: 'Evolução contínua', description: 'Aprimoramentos definidos conforme uso e validação.' }, { status: 'Planejada', title: 'Publicação profissional', description: 'Demonstração, documentação e GitHub quando aplicável.' }],
    coverImage: `/images/projects/${project.id}/cover.${visualExtension(project.id)}`,
    coverAlt: `Capa visual do projeto ${project.title}`,
    gallery: createGallery(project.id, project.title),
    badges: [project.type, project.status, project.featured ? 'Projeto em destaque' : 'Portfólio oficial'].filter(Boolean) as string[],
    caseStudyUrl: `/cases/${project.id}`,
    demoUrl: project.id === 'brand-book-premium' ? '/brand-book' : undefined,
    githubUrl: project.githubUrl,
    related: [portfolioProjects[(index + 1) % portfolioProjects.length].id, portfolioProjects[(index + 2) % portfolioProjects.length].id],
    accent: project.accent,
    certifications: [...defaultProjectCertifications, ...((project.id.includes('white-label') ? ['desenvolvedor-full-stack', 'especialista-white-label', 'especialista-delivery'] : project.id.includes('delivery') || project.id.includes('marmitaria') ? ['especialista-delivery'] : []) as CertificationId[])],
    lessons: ['Validar decisões técnicas em etapas reduz riscos e retrabalho.', 'Centralizar dados evita duplicação e facilita a evolução do produto.', 'Documentação e homologação transformam desenvolvimento em ativo profissional.'],
  }
  return { ...base, ...overrides[project.id] }
}

export const projectDetails = portfolioProjects.map((_, index) => makeDetail(index))
export const projectDetailMap = new Map(projectDetails.map((project) => [project.slug, project]))
