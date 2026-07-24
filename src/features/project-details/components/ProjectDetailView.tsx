import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, GitBranch } from 'lucide-react'
import { portfolioProjects } from '../../portfolio/data/portfolioProjects'
import { projectCover } from '../../portfolio/components/PortfolioShowcase'
import type { ProjectDetail } from '../types/ProjectDetail'
import '../../../styles/project-details.css'
import { CertificationSection } from '../../certifications/index'
import { ProjectMediaGallery } from '../../project-media'
import { ProjectProductShowcase } from '../../project-showcase'
import { ProjectCommercialSection } from '../../project-commercial'

function Action({ href, children, primary = false }: { href?: string; children: React.ReactNode; primary?: boolean }) {
  if (!href) return <span className="project-detail-action is-disabled" aria-disabled="true">{children}</span>
  return <a className={`project-detail-action${primary ? ' is-primary' : ''}`} href={href}>{children}</a>
}

export function ProjectDetailView({ project }: { project: ProjectDetail }) {
  const currentIndex = portfolioProjects.findIndex((item) => item.id === project.slug)
  const previous = portfolioProjects[(currentIndex - 1 + portfolioProjects.length) % portfolioProjects.length]
  const next = portfolioProjects[(currentIndex + 1) % portfolioProjects.length]
  const related = project.related.map((slug) => portfolioProjects.find((item) => item.id === slug)).filter(Boolean)

  return (
    <main className={`project-detail-page project-detail-${project.accent}`}>
      <section className="project-detail-hero home-container">
        <a className="project-back" href="/#projetos"><ArrowLeft size={17} /> Voltar aos projetos</a>
        <div className="project-detail-hero-grid">
          <div className="project-detail-copy">
            <div className="project-detail-kicker">{project.category} · {project.year}</div>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
            <div className="project-detail-badges">{project.badges.map((badge) => <span key={badge}>{badge}</span>)}</div>
            <div className="project-detail-actions">
              <Action href={project.demoUrl} primary><ExternalLink size={16} /> Ver demonstração</Action>
              <Action href={project.caseStudyUrl}><ArrowRight size={16} /> Case Study</Action>
              <Action href={project.githubUrl}><GitBranch size={16} /> GitHub</Action>
            </div>
          </div>
          <div className="project-detail-showcase glass-card">
            <div className="project-cover-frame"><img src={project.coverImage} alt={project.coverAlt} /><span>{project.slug}.app</span></div>
            <dl><div><dt>Cliente</dt><dd>{project.client}</dd></div><div><dt>Status</dt><dd>{project.status}</dd></div><div><dt>Tipo</dt><dd>{project.type}</dd></div></dl>
          </div>
        </div>
      </section>

      <section className="project-detail-section home-container">
        <ProjectProductShowcase project={project} />
      </section>

      <section className="project-detail-section home-container project-story-grid">
        <article><span>01 · SOBRE</span><h2>Visão geral do projeto</h2><p>{project.description}</p></article>
        <div className="project-story-cards"><article className="glass-card"><small>DESAFIO</small><p>{project.challenge}</p></article><article className="glass-card"><small>SOLUÇÃO</small><p>{project.solution}</p></article><article className="glass-card"><small>RESULTADO</small><p>{project.result}</p></article></div>
      </section>

      <section className="project-detail-section home-container"><div className="project-section-heading"><span>02 · GALERIA</span><h2>Experiência visual</h2><p className="project-section-intro">Explore as principais telas do projeto. Clique na imagem para abrir a visualização ampliada.</p></div><ProjectMediaGallery items={project.gallery} projectTitle={project.title} /></section>

      <section className="project-detail-section home-container project-tech-grid"><div><div className="project-section-heading"><span>03 · TECNOLOGIAS</span><h2>Base técnica</h2></div><div className="project-tech-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div><div><div className="project-section-heading"><span>04 · RECURSOS</span><h2>Principais entregas</h2></div><ul className="project-feature-list">{project.features.map((feature) => <li key={feature}><CheckCircle2 size={17} />{feature}</li>)}</ul></div></section>

      <section className="project-detail-section home-container"><div className="project-section-heading"><span>05 · PROCESSO</span><h2>Desenvolvimento estruturado</h2></div><div className="project-process">{project.process.map((step, index) => <article key={step.title}><strong>{String(index + 1).padStart(2, '0')}</strong><div><h3>{step.title}</h3><p>{step.description}</p></div></article>)}</div></section>

      <section className="project-detail-section home-container"><div className="project-metrics glass-card">{project.metrics.map((metric) => <article key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></article>)}</div></section>

      <section className="project-detail-section home-container"><div className="project-section-heading"><span>06 · ROADMAP</span><h2>Próximas versões</h2></div><div className="project-roadmap">{project.roadmap.map((item) => <article className="glass-card" key={item.title}><span>{item.status}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>

      <div className="project-detail-section home-container"><CertificationSection ids={project.certifications} /></div>

      <ProjectCommercialSection project={project} />

      <section className="project-detail-section home-container"><div className="project-section-heading"><span>09 · RELACIONADOS</span><h2>Continue explorando</h2></div><div className="related-projects related-project-art-grid">{related.map((item) => item && <a className="related-project-art" href={`/projetos/${item.id}`} key={item.id} aria-label={`Abrir projeto ${item.title}`}><img src={projectCover(item.id)} alt={`Arte completa do projeto ${item.title}`} loading="lazy" decoding="async" /><span className="sr-only">{item.title}. {item.summary}</span></a>)}</div></section>

      <nav className="project-switcher home-container" aria-label="Navegação entre projetos"><a href={`/projetos/${previous.id}`}><ArrowLeft size={17} /><span><small>Projeto anterior</small><strong>{previous.title}</strong></span></a><a href={`/projetos/${next.id}`}><span><small>Próximo projeto</small><strong>{next.title}</strong></span><ArrowRight size={17} /></a></nav>
    </main>
  )
}
