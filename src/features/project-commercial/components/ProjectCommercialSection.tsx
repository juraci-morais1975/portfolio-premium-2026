import { ArrowRight, BarChart3, CheckCircle2, Code2, Mail, MessageCircle, Rocket, ShieldCheck, Sparkles, Target, Users } from 'lucide-react'
import type { ProjectDetail } from '../../project-details/types/ProjectDetail'

const benefits = [
  { icon: Target, title: 'Solução orientada ao negócio', text: 'Arquitetura pensada para resolver necessidades reais e apoiar os objetivos comerciais da empresa.' },
  { icon: Users, title: 'Experiência profissional', text: 'Interface clara, responsiva e preparada para transmitir confiança em todos os dispositivos.' },
  { icon: Rocket, title: 'Base pronta para evoluir', text: 'Código modular que permite ampliar recursos sem reconstruir o produto desde o início.' },
  { icon: ShieldCheck, title: 'Entrega validada', text: 'Desenvolvimento por etapas, revisão técnica e homologação antes da publicação oficial.' },
]

const qualitySignals = [
  { icon: Code2, value: '100%', label: 'Projeto autoral' },
  { icon: Sparkles, value: 'Premium', label: 'Padrão visual' },
  { icon: BarChart3, value: 'Escalável', label: 'Arquitetura' },
  { icon: CheckCircle2, value: 'Validado', label: 'Fluxo de entrega' },
]


export function ProjectCommercialSection({ project }: { project: ProjectDetail }) {
  const contactUrl = `/contato?projeto=${encodeURIComponent(project.slug)}`
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`Olá! Conheci o projeto ${project.title} no portfólio e gostaria de conversar sobre uma solução personalizada.`)}`

  return <>
    <section className="project-commercial-section home-container" aria-labelledby="commercial-benefits-title">
      <div className="commercial-heading">
        <div><span>07 · VALOR COMERCIAL</span><h2 id="commercial-benefits-title">O que uma solução como esta pode gerar para sua empresa</h2></div>
        <p>Mais do que uma apresentação técnica, este projeto demonstra uma base que pode ser adaptada a marcas, operações e objetivos comerciais diferentes.</p>
      </div>
      <div className="commercial-benefits-grid">
        {benefits.map(({ icon: Icon, title, text }) => <article key={title}><Icon size={22}/><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </section>

    <section className="project-commercial-section home-container">
      <div className="commercial-heading compact">
        <div><span>08 · CONFIANÇA</span><h2>Indicadores de qualidade da entrega</h2></div>
      </div>
      <div className="commercial-quality-grid">
        {qualitySignals.map(({ icon: Icon, value, label }) => <article key={label}><Icon size={20}/><strong>{value}</strong><span>{label}</span></article>)}
      </div>
    </section>

    <section className="project-commercial-section home-container">
      <div className="project-commercial-cta">
        <div className="project-commercial-copy">
          <span>PROJETO PERSONALIZADO</span>
          <h2>Gostou de {project.title}?</h2>
          <p>Podemos usar esta referência para planejar uma solução exclusiva, alinhada à identidade, ao público e à operação da sua empresa.</p>
          <ul>
            <li><CheckCircle2 size={17}/>Diagnóstico inicial do projeto</li>
            <li><CheckCircle2 size={17}/>Proposta técnica e comercial</li>
            <li><CheckCircle2 size={17}/>Desenvolvimento organizado por etapas</li>
          </ul>
        </div>
        <aside className="project-contact-card">
          <small>INICIE UMA CONVERSA</small>
          <h3>Solicite uma proposta</h3>
          <p>Conte brevemente o que sua empresa precisa. O projeto será analisado a partir dos seus objetivos reais.</p>
          <a className="commercial-contact-primary" href={contactUrl}><Mail size={18}/> Solicitar orçamento <ArrowRight size={17}/></a>
          <a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Compartilhar pelo WhatsApp</a>
          <span>Nenhuma contratação é realizada sem alinhamento prévio de escopo.</span>
        </aside>
      </div>
    </section>
  </>
}
