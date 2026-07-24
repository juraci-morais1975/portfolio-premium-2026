import { useMemo, useState } from 'react'
import {
  ArrowRight, Bot, BriefcaseBusiness, CheckCircle2, Database, ExternalLink, GitBranch,
  Layers3, LayoutDashboard, MonitorSmartphone, Palette, Rocket, Search, ShoppingBag,
} from 'lucide-react'
import { portfolioProjects } from '../data/portfolioProjects'
import type { PortfolioProject } from '../types/PortfolioProject'
import '../../../styles/portfolio-showcase.css'

const iconMap = {
  layers: Layers3, shopping: ShoppingBag, mobile: MonitorSmartphone, bot: Bot,
  palette: Palette, layout: LayoutDashboard, database: Database, rocket: Rocket, briefcase: BriefcaseBusiness,
}


const visualProjects = new Set([
  'white-label-economy',
  'adriju-utilidades',
  'mobilidade-urbana-mvp',
  'portfolio-premium-2026',
])

function projectCover(projectId: string) {
  return `/images/projects/${projectId}/${visualProjects.has(projectId) ? 'cover.webp' : 'cover.svg'}`
}

const categories = ['Todos', ...Array.from(new Set(portfolioProjects.map((project) => project.category)))]

function ProjectAction({ href, children, muted = false }: { href?: string; children: React.ReactNode; muted?: boolean }) {
  if (!href) return <span className="portfolio-action portfolio-action-muted" aria-disabled="true">{children}</span>
  return <a className={`portfolio-action${muted ? ' portfolio-action-muted' : ''}`} href={href}>{children}</a>
}

function PortfolioCard({ project }: { project: PortfolioProject }) {
  const Icon = iconMap[project.icon]
  return (
    <article className={`portfolio-card portfolio-accent-${project.accent}${project.featured ? ' portfolio-card-featured' : ''}`}>
      <div className="portfolio-card-visual">
        <div className="portfolio-card-topline">
          <span className="portfolio-index">{project.number}</span>
          <span className="portfolio-status"><i />{project.status}</span>
        </div>
        <div className="portfolio-mockup portfolio-mockup-real">
          <div className="portfolio-browser-bar"><i /><i /><i /><span>{project.id}.app</span></div>
          <img
            src={projectCover(project.id)}
            alt={`Mockup visual do projeto ${project.title}`}
            loading="lazy"
            decoding="async"
          />
          <span className="portfolio-mockup-icon" aria-hidden="true"><Icon size={18} /></span>
        </div>
        <span className="portfolio-metric">{project.metric}</span>
        {project.featured && <span className="portfolio-featured-badge">Destaque</span>}
      </div>
      <div className="portfolio-card-content">
        <div className="portfolio-card-meta"><span>{project.category}</span><small>{project.type}</small></div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul>{project.highlights.map((item) => <li key={item}><CheckCircle2 size={14} />{item}</li>)}</ul>
        <div className="portfolio-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
        <div className="portfolio-actions">
          <ProjectAction href={project.projectUrl}><ExternalLink size={15} /> Ver projeto</ProjectAction>
          <ProjectAction href={project.caseStudyUrl}><ArrowRight size={15} /> Case Study</ProjectAction>
          <ProjectAction href={project.githubUrl} muted><GitBranch size={15} /> GitHub</ProjectAction>
        </div>
      </div>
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
        <div><div className="home-kicker">04 · SHOWCASE PREMIUM</div><h2>Produtos e projetos construídos para uso real</h2></div>
        <p>Explore soluções autorais e comerciais por categoria, tecnologia ou objetivo.</p>
      </header>

      <div className="portfolio-stats glass-card">{stats.map(([value, label]) => <article key={label}><strong>{value}</strong><span>{label}</span></article>)}</div>

      <div className="portfolio-toolbar glass-card">
        <label className="portfolio-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar projeto, tecnologia ou categoria" aria-label="Pesquisar projetos" /></label>
        <div className="portfolio-filters" aria-label="Filtrar projetos por categoria">{categories.map((item) => <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div>
      </div>

      <div className="portfolio-results"><span>{filteredProjects.length} projeto{filteredProjects.length === 1 ? '' : 's'} encontrado{filteredProjects.length === 1 ? '' : 's'}</span>{(query || category !== 'Todos') && <button onClick={() => { setQuery(''); setCategory('Todos') }}>Limpar filtros</button>}</div>

      <div className="portfolio-grid">{filteredProjects.map((project) => <PortfolioCard project={project} key={project.id} />)}</div>
      {filteredProjects.length === 0 && <div className="portfolio-empty glass-card"><Search size={26} /><strong>Nenhum projeto encontrado</strong><p>Altere a pesquisa ou selecione outra categoria.</p></div>}

      <div className="projects-cta glass-card"><div><span>CASE STUDIES PROFISSIONAIS</span><strong>Conheça os projetos por dentro: desafio, processo, arquitetura e resultado.</strong></div><a className="button button-secondary" href="/cases">Explorar Case Studies <ArrowRight size={17} /></a></div>
    </section>
  )
}

export default PortfolioShowcase
