import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, GitBranch, Lightbulb, Target } from 'lucide-react'
import { projectDetailMap } from '../../features/project-details/data/projectDetails'
import { portfolioProjects } from '../../features/portfolio/data/portfolioProjects'
import { CertificationSection } from '../../features/certifications'
import { ProjectMediaGallery } from '../../features/project-media'
import NotFoundPage from '../NotFound'

export function CaseStudyPage({ slug }: { slug: string }) {
  const project = projectDetailMap.get(slug)
  if (!project) return <NotFoundPage title="Case study não encontrado" description="O projeto solicitado não existe ou ainda não está disponível para consulta." />
  const index = portfolioProjects.findIndex((item) => item.id === slug)
  const previous = portfolioProjects[(index - 1 + portfolioProjects.length) % portfolioProjects.length]
  const next = portfolioProjects[(index + 1) % portfolioProjects.length]

  return <main className={`premium-case-page case-accent-${project.accent}`} id="conteudo-principal">
    <section className="premium-case-hero home-container">
      <a className="cases-back-link" href="/cases"><ArrowLeft size={17}/> Todos os Case Studies</a>
      <div className="premium-case-kicker">CASE STUDY OFICIAL · {project.year}</div>
      <div className="premium-case-hero-grid"><div><h1>{project.title}</h1><p>{project.summary}</p><div className="premium-case-tags">{project.technologies.map(t=><span key={t}>{t}</span>)}</div><div className="premium-case-actions"><a href={`/projetos/${project.slug}`}>Ver página do projeto <ArrowRight size={17}/></a>{project.demoUrl && <a href={project.demoUrl}>Demonstração <ExternalLink size={16}/></a>}{project.githubUrl && <a href={project.githubUrl}>GitHub <GitBranch size={16}/></a>}</div></div><aside><span>PROJETO</span><dl><div><dt>Categoria</dt><dd>{project.category}</dd></div><div><dt>Cliente</dt><dd>{project.client}</dd></div><div><dt>Status</dt><dd>{project.status}</dd></div><div><dt>Tipo</dt><dd>{project.type}</dd></div></dl></aside></div>
    </section>

    <section className="premium-case-metrics home-container">{project.metrics.map(m=><article key={m.label}><strong>{m.value}</strong><span>{m.label}</span></article>)}</section>

    <section className="premium-case-section home-container"><header><span>01 · CONTEXTO</span><h2>O desafio e os objetivos</h2></header><div className="premium-case-two-columns"><article><Target/><h3>O desafio</h3><p>{project.challenge}</p></article><article><Lightbulb/><h3>Objetivo estratégico</h3><p>{project.description}</p></article></div></section>

    <section className="premium-case-section home-container"><header><span>02 · SOLUÇÃO</span><h2>Decisões que estruturaram o produto</h2><p>{project.solution}</p></header><div className="premium-case-feature-grid">{project.features.map(feature=><article key={feature}><CheckCircle2 size={18}/><h3>{feature}</h3><p>Recurso planejado e implementado dentro da arquitetura modular do projeto.</p></article>)}</div></section>

    <section className="premium-case-section home-container"><header><span>03 · PROCESSO</span><h2>Desenvolvimento por etapas</h2></header><div className="premium-case-timeline">{project.process.map((step,i)=><article key={step.title}><strong>{String(i+1).padStart(2,'0')}</strong><div><h3>{step.title}</h3><p>{step.description}</p></div></article>)}</div></section>

    <section className="premium-case-section home-container"><header><span>04 · RESULTADOS</span><h2>Entrega e impacto</h2><p>{project.result}</p></header><ProjectMediaGallery items={project.gallery} projectTitle={project.title} compact /></section>

    <section className="premium-case-section home-container"><header><span>05 · APRENDIZADOS</span><h2>Lições aplicadas ao próximo ciclo</h2></header><ul className="premium-case-lessons">{project.lessons.map(item=><li key={item}><CheckCircle2 size={19}/>{item}</li>)}</ul></section>

    <section className="premium-case-section home-container"><header><span>06 · ROADMAP</span><h2>Evolução planejada</h2></header><div className="premium-case-roadmap">{project.roadmap.map(item=><article key={item.title}><span>{item.status}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>

    <div className="home-container"><CertificationSection ids={project.certifications}/></div>

    <nav className="premium-case-switcher home-container"><a href={`/cases/${previous.id}`}><ArrowLeft/><span><small>Case anterior</small><strong>{previous.title}</strong></span></a><a href={`/cases/${next.id}`}><span><small>Próximo case</small><strong>{next.title}</strong></span><ArrowRight/></a></nav>
  </main>
}
export default CaseStudyPage
