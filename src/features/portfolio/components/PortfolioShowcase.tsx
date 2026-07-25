import { useMemo, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { portfolioProjects } from '../data/portfolioProjects'
import type { PortfolioProject } from '../types/PortfolioProject'
import '../../../styles/portfolio-showcase.css'

const premiumVisualProjects = new Set([
  'white-label-premium',
  'white-label-economy',
  'adriju-utilidades',
  'mobilidade-urbana-mvp',
  'portfolio-premium-2026',
  'zanchetta-marmitaria',
  'landing-pages-premium',
])

export function projectCover(projectId: string) {
  return `/images/projects/${projectId}/cover.${premiumVisualProjects.has(projectId) ? 'webp' : 'svg'}`
}

const categories = ['Todos', ...Array.from(new Set(portfolioProjects.map((project) => project.category)))]

function projectDestination(project: PortfolioProject) {
  return project.projectUrl ?? project.caseStudyUrl ?? `/projetos/${project.id}`
}

function PortfolioArtCard({ project }: { project: PortfolioProject }) {
  return (
    <article className={`portfolio-art-card portfolio-accent-${project.accent}${project.featured ? ' is-featured' : ''}`}>
      <a className="portfolio-art-link" href={projectDestination(project)} aria-label={`Abrir projeto ${project.title}`}>
        <img
          src={projectCover(project.id)}
          alt={`Arte completa de apresentação do projeto ${project.title}`}
          loading="lazy"
          decoding="async"
        />
        <span className="portfolio-art-focus" aria-hidden="true" />
        <span className="sr-only">{project.title}. {project.summary}</span>
      </a>
      <nav className="portfolio-art-actions" aria-label={`Ações do projeto ${project.title}`}>
        <a href={projectDestination(project)}>Ver projeto</a>
        <a href={project.caseStudyUrl ?? `/cases/${project.id}`}>Case Study</a>
      </nav>
    </article>
  )
}

export function PortfolioShowcase() {
  const [category, setCategory] = useState('Todos')
  const [query, setQuery] = useState('')

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return portfolioProjects.filter((project) => {
      const categoryMatch = category === 'Todos' || project.category === category
      const searchable = [project.title, project.category, project.summary, project.client, project.type, ...project.technologies, ...project.highlights].join(' ').toLowerCase()
      return categoryMatch && (!normalized || searchable.includes(normalized))
    })
  }, [category, query])

  const stats = [
    [String(portfolioProjects.length).padStart(2, '0'), 'Projetos catalogados'],
    [String(new Set(portfolioProjects.flatMap((p) => p.technologies)).size).padStart(2, '0'), 'Tecnologias e áreas'],
    [String(portfolioProjects.filter((p) => p.type === 'Produto oficial').length).padStart(2, '0'), 'Produtos oficiais'],
    [String(portfolioProjects.filter((p) => p.caseStudyUrl).length).padStart(2, '0'), 'Case Study publicado'],
  ]

  return (
    <section className="portfolio-section home-container" id="projetos">
      <header className="home-section-header portfolio-heading">
        <div><div className="home-kicker">04 · WHITE LABEL PREMIUM</div><h2>Projetos apresentados como produtos digitais completos</h2></div>
        <p>Cada card utiliza uma arte final integral. Os detalhes técnicos permanecem nas páginas internas.</p>
      </header>

      <div className="portfolio-stats glass-card">{stats.map(([value, label]) => <article key={label}><strong>{value}</strong><span>{label}</span></article>)}</div>

      <div className="portfolio-toolbar glass-card">
        <label className="portfolio-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar projeto, tecnologia ou categoria" aria-label="Pesquisar projetos" /></label>
        <div className="portfolio-filters" aria-label="Filtrar projetos por categoria">{categories.map((item) => <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div>
      </div>

      <div className="portfolio-results"><span>{filteredProjects.length} projeto{filteredProjects.length === 1 ? '' : 's'} encontrado{filteredProjects.length === 1 ? '' : 's'}</span>{(query || category !== 'Todos') && <button onClick={() => { setQuery(''); setCategory('Todos') }}>Limpar filtros</button>}</div>

      <div className="portfolio-art-grid">{filteredProjects.map((project) => <PortfolioArtCard project={project} key={project.id} />)}</div>
      {filteredProjects.length === 0 && <div className="portfolio-empty glass-card"><Search size={26} /><strong>Nenhum projeto encontrado</strong><p>Altere a pesquisa ou selecione outra categoria.</p></div>}

      <div className="projects-cta glass-card"><div><span>CASE STUDIES PROFISSIONAIS</span><strong>Conheça os projetos por dentro: desafio, processo, arquitetura e resultado.</strong></div><a className="button button-secondary" href="/cases">Explorar Case Studies <ArrowRight size={17} /></a></div>
    </section>
  )
}

export default PortfolioShowcase
