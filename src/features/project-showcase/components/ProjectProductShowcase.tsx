import { ArrowUpRight, Check, Monitor, Smartphone, Tablet, Video } from 'lucide-react'
import type { ProjectDetail } from '../../project-details/types/ProjectDetail'

interface ProjectProductShowcaseProps {
  project: ProjectDetail
}

export function ProjectProductShowcase({ project }: ProjectProductShowcaseProps) {
  const desktop = project.gallery.find((item) => item.device === 'desktop') ?? project.gallery[0]
  const dashboard = project.gallery.find((item) => item.device === 'dashboard') ?? project.gallery[1] ?? desktop
  const mobile = project.gallery.find((item) => item.device === 'mobile') ?? project.gallery[2] ?? desktop

  return (
    <section className="product-showcase" aria-labelledby="product-showcase-title">
      <div className="product-showcase-heading">
        <div>
          <span>APRESENTAÇÃO DO PRODUTO</span>
          <h2 id="product-showcase-title">Uma experiência criada para vender, operar e crescer.</h2>
        </div>
        <p>{project.description}</p>
      </div>

      <div className="device-stage" style={{ '--showcase-accent': project.accent } as React.CSSProperties}>
        <div className="device-stage-glow" aria-hidden="true" />

        <div className="device-laptop">
          <div className="device-laptop-screen">
            <div className="device-browser-bar"><i /><i /><i /><span>{project.slug}.app</span></div>
            <img src={desktop?.src ?? project.coverImage} alt={desktop?.alt ?? project.coverAlt} />
          </div>
          <div className="device-laptop-base" />
        </div>

        <div className="device-tablet">
          <div className="device-tablet-camera" />
          <img src={dashboard?.src ?? project.coverImage} alt={dashboard?.alt ?? project.coverAlt} />
        </div>

        <div className="device-phone">
          <div className="device-phone-notch" />
          <img src={mobile?.src ?? project.coverImage} alt={mobile?.alt ?? project.coverAlt} />
          <div className="device-phone-home" />
        </div>

        <div className="device-stage-caption">
          <span><Monitor size={16} /> Desktop</span>
          <span><Tablet size={16} /> Tablet</span>
          <span><Smartphone size={16} /> Mobile</span>
        </div>
      </div>

      <div className="showcase-feature-grid">
        {project.features.slice(0, 6).map((feature, index) => (
          <article key={feature}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <Check size={18} />
            <h3>{feature}</h3>
            <p>Recurso integrado à experiência do produto, planejado para oferecer clareza, eficiência e evolução contínua.</p>
          </article>
        ))}
      </div>

      <div className="showcase-commercial-cta">
        <div>
          <span>PRODUTO DIGITAL AUTORAL</span>
          <h2>{project.title}</h2>
          <p>{project.result}</p>
        </div>
        <div className="showcase-commercial-actions">
          {project.demoUrl ? <a href={project.demoUrl}>Abrir demonstração <ArrowUpRight size={18} /></a> : <span aria-disabled="true">Demonstração em preparação <ArrowUpRight size={18} /></span>}
          <a href={project.caseStudyUrl}>Ver Case Study <ArrowUpRight size={18} /></a>
          <span className="showcase-video-ready"><Video size={17} /> Espaço preparado para vídeo</span>
        </div>
      </div>
    </section>
  )
}
