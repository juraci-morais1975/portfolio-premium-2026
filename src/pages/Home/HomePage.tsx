import {
  ArrowRight,
  Award,
  Braces,
  CheckCircle2,
  Code2,
  Database,
  Gauge,
  Palette,
  ShieldCheck,
  Sparkles,
  Layers3,
  MonitorSmartphone,
  Mail,
  Boxes,
  CloudCog,
  GitBranch,
  ServerCog,
  Wrench,
  Compass,
  ClipboardCheck,
  MessageCircle,
  CalendarDays,
  Send,
  Rocket,
  Workflow,
} from 'lucide-react'
import { useEffect } from 'react'
import '../../styles/home.css'
import '../../styles/etapa-3-4.css'
import { PortfolioShowcase } from '../../features/portfolio'

const services = [
  {
    icon: Code2,
    title: 'Desenvolvimento Full Stack',
    text: 'Aplicações completas, responsivas e preparadas para transformar operações e ideias em produtos digitais profissionais.',
    deliverables: ['Interfaces premium', 'Regras de negócio', 'Painéis administrativos'],
    accent: 'service-blue',
  },
  {
    icon: Workflow,
    title: 'Arquitetura e Integrações',
    text: 'Estruturas organizadas, APIs, bancos de dados e automações conectadas com segurança, clareza e escalabilidade.',
    deliverables: ['APIs e serviços', 'Firebase e dados', 'Integrações comerciais'],
    accent: 'service-violet',
  },
  {
    icon: Palette,
    title: 'UX/UI e Experiência Premium',
    text: 'Interfaces que combinam identidade visual, usabilidade e acabamento para gerar confiança em todos os dispositivos.',
    deliverables: ['Design responsivo', 'Design system', 'Jornadas de conversão'],
    accent: 'service-cyan',
  },
  {
    icon: Rocket,
    title: 'Produto e Evolução Digital',
    text: 'Planejamento técnico e comercial para lançar, validar e evoluir soluções com uma base sustentável.',
    deliverables: ['MVP estratégico', 'Roadmap técnico', 'Otimização contínua'],
    accent: 'service-indigo',
  },
]


const skillGroups = [
  {
    icon: MonitorSmartphone,
    title: 'Frontend',
    description: 'Interfaces responsivas, componentizadas e orientadas à experiência.',
    accent: 'skill-blue',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Vite'],
  },
  {
    icon: ServerCog,
    title: 'Backend e APIs',
    description: 'Regras de negócio, serviços e integrações preparadas para uso real.',
    accent: 'skill-violet',
    skills: ['Node.js', 'REST APIs', 'Firebase', 'Autenticação'],
  },
  {
    icon: Database,
    title: 'Dados e Plataformas',
    description: 'Estruturas de dados e plataformas conectadas à operação comercial.',
    accent: 'skill-cyan',
    skills: ['Firestore', 'WordPress', 'WooCommerce', 'DSers'],
  },
  {
    icon: CloudCog,
    title: 'Cloud e Publicação',
    description: 'Builds, hospedagem e entrega contínua com foco em estabilidade.',
    accent: 'skill-indigo',
    skills: ['Netlify', 'Firebase Hosting', 'Vercel', 'SEO Técnico'],
  },
  {
    icon: Palette,
    title: 'Design e Produto',
    description: 'Decisões visuais e de produto que aumentam clareza e valor percebido.',
    accent: 'skill-pink',
    skills: ['UX/UI', 'Design System', 'Figma', 'Canva'],
  },
  {
    icon: Wrench,
    title: 'Ferramentas e Qualidade',
    description: 'Fluxo organizado para desenvolver, testar, versionar e documentar.',
    accent: 'skill-amber',
    skills: ['Git', 'GitHub', 'VS Code', 'ESLint', 'TypeScript Build'],
  },
]

const capabilityStats = [
  ['React + TypeScript', 'Stack principal'],
  ['Full Stack', 'Atuação técnica'],
  ['Responsivo', 'Padrão de interface'],
  ['Produto real', 'Foco de entrega'],
]


export function HomePage() {
  useEffect(() => {
    document.title = 'Juraci Morais | Full Stack Developer'
  }, [])

  return (
    <>
      <main className="home-shell" id="conteudo-principal" tabIndex={-1}>
      <div className="home-ambient home-ambient-one" />
      <div className="home-ambient home-ambient-two" />


      <section className="home-hero home-container" id="inicio">
        <div className="hero-copy">
          <div className="home-eyebrow"><span className="status-dot" /> DISPONÍVEL PARA NOVOS PROJETOS</div>
          <h1>Transformo ideias em <span>produtos digitais de alto padrão.</span></h1>
          <p>Desenvolvimento Full Stack, arquitetura de sistemas e experiências digitais criadas para gerar confiança, eficiência e valor comercial.</p>
          <div className="home-actions">
            <a className="button button-primary" href="#projetos">Explorar projetos <ArrowRight size={18} /></a>
            <a className="button button-secondary" href="/contato">Solicitar uma proposta</a>
          </div>
          <div className="trust-row">
            <span><CheckCircle2 size={16} /> Design responsivo</span>
            <span><CheckCircle2 size={16} /> Código organizado</span>
            <span><CheckCircle2 size={16} /> Entrega orientada a resultados</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Painel visual de projetos">
          <div className="hero-window glass-card">
            <div className="window-bar"><i /><i /><i /><span>portfolio.juracimorais.dev</span></div>
            <div className="window-content">
              <aside><div className="mini-logo">JM</div><i /><i /><i /><i /></aside>
              <div className="dashboard-preview">
                <div className="preview-heading"><span>Visão geral</span><b>2026</b></div>
                <div className="preview-stats"><article><small>PROJETOS</small><strong>24+</strong></article><article><small>STACKS</small><strong>08</strong></article><article><small>QUALIDADE</small><strong>100%</strong></article></div>
                <div className="preview-chart"><span /><span /><span /><span /><span /><span /><span /></div>
                <div className="preview-bottom"><div /><div /></div>
              </div>
            </div>
          </div>
          <div className="floating-code glass-card"><Braces size={20} /><div><strong>Clean Architecture</strong><span>Escalável e sustentável</span></div></div>
          <div className="floating-award glass-card"><Award size={20} /><div><strong>Experiência Premium</strong><span>Design com propósito</span></div></div>
        </div>
      </section>

      <section className="metrics-strip home-container glass-card">
        <article><strong>24+</strong><span>Projetos desenvolvidos</span></article>
        <article><strong>08</strong><span>Tecnologias principais</span></article>
        <article><strong>100%</strong><span>Experiências responsivas</span></article>
        <article><strong>360°</strong><span>Visão de produto</span></article>
      </section>

      <section className="about-premium-section home-container" id="sobre">
        <header className="home-section-header about-premium-header">
          <div><div className="home-kicker">01 · SOBRE MIM E POSICIONAMENTO</div><h2>Desenvolvimento com visão de produto e compromisso com a entrega.</h2></div>
          <p>Atuação Full Stack conectando estratégia, arquitetura, experiência e operação para transformar necessidades reais em produtos digitais profissionais.</p>
        </header>

        <div className="about-premium-layout">
          <aside className="about-profile-card glass-card">
            <div className="about-profile-glow" />
            <div className="about-monogram"><span>JM</span><i /></div>
            <span className="about-availability"><i /> DISPONÍVEL PARA NOVOS PROJETOS</span>
            <h3>Juraci Morais</h3>
            <strong>Full Stack Developer</strong>
            <p>Construo soluções digitais com base técnica organizada, identidade visual consistente e foco no valor entregue ao negócio.</p>
            <div className="about-profile-tags"><span>React</span><span>TypeScript</span><span>Firebase</span><span>UX/UI</span></div>
            <a className="button button-primary about-profile-cta" href="/contato">Conversar sobre um projeto <ArrowRight size={17} /></a>
          </aside>

          <div className="about-story">
            <article className="about-manifesto glass-card">
              <span className="about-card-label"><Sparkles size={14} /> POSICIONAMENTO PROFISSIONAL</span>
              <h3>Não entrego apenas código. Estruturo produtos preparados para representar marcas e sustentar operações.</h3>
              <p>Meu processo une entendimento do negócio, decisões técnicas, experiência do usuário e validação contínua. O resultado são soluções que comunicam confiança, funcionam em diferentes dispositivos e permanecem organizadas para evoluir.</p>
            </article>

            <div className="about-values-grid">
              <article className="glass-card"><Code2 size={21} /><strong>Execução técnica</strong><p>Componentes, integrações e regras de negócio construídos com clareza.</p></article>
              <article className="glass-card"><Layers3 size={21} /><strong>Visão de produto</strong><p>Cada decisão considera usuário, operação, posicionamento e evolução.</p></article>
              <article className="glass-card"><ShieldCheck size={21} /><strong>Responsabilidade</strong><p>Etapas revisadas, builds validados e funcionalidades homologadas preservadas.</p></article>
              <article className="glass-card"><Award size={21} /><strong>Acabamento premium</strong><p>Interfaces responsivas e consistentes que aumentam o valor percebido.</p></article>
            </div>

            <div className="about-principles glass-card">
              <span>COMO EU TRABALHO</span>
              <div><b>01</b><p><strong>Entendo</strong> o negócio e o objetivo antes de definir a solução.</p></div>
              <div><b>02</b><p><strong>Organizo</strong> arquitetura, etapas e critérios de aprovação.</p></div>
              <div><b>03</b><p><strong>Desenvolvo</strong> de forma incremental, testável e documentada.</p></div>
              <div><b>04</b><p><strong>Entrego</strong> uma base completa, validada e pronta para evoluir.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section home-container" id="servicos">
        <header className="home-section-header">
          <div><div className="home-kicker">02 · SERVIÇOS PREMIUM</div><h2>Da estratégia à solução em produção</h2></div>
          <p>Serviços conectados para transformar necessidades reais em experiências digitais profissionais, seguras e prontas para evoluir.</p>
        </header>

        <div className="services-premium-layout">
          <aside className="services-manifesto glass-card">
            <div className="services-manifesto-glow" />
            <span className="services-badge"><Sparkles size={14} /> ATUAÇÃO 360°</span>
            <h3>Um único parceiro para produto, tecnologia e experiência.</h3>
            <p>Cada entrega combina visão de negócio, decisões técnicas e acabamento visual para reduzir riscos e aumentar o valor percebido.</p>
            <div className="services-proof-grid">
              <article><Gauge size={19} /><strong>Performance</strong><span>Experiências rápidas e responsivas</span></article>
              <article><ShieldCheck size={19} /><strong>Confiabilidade</strong><span>Estruturas organizadas e sustentáveis</span></article>
              <article><Database size={19} /><strong>Integração</strong><span>Dados e serviços conectados</span></article>
              <article><MonitorSmartphone size={19} /><strong>Experiência</strong><span>Consistência em todos os dispositivos</span></article>
            </div>
            <a className="button button-primary services-manifesto-cta" href="/contato">Planejar meu projeto <ArrowRight size={17} /></a>
          </aside>

          <div className="services-premium-grid">
            {services.map(({ icon: Icon, title, text, deliverables, accent }, index) => (
              <article className={`service-premium-card glass-card ${accent}`} key={title}>
                <div className="service-premium-head">
                  <div className="service-icon"><Icon size={24} /></div>
                  <span className="service-number">0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <ul>
                  {deliverables.map((item) => <li key={item}><CheckCircle2 size={14} />{item}</li>)}
                </ul>
                <span className="service-link">Solução sob medida <ArrowRight size={15} /></span>
              </article>
            ))}
          </div>
        </div>

        <div className="services-flow glass-card">
          <span>DIAGNÓSTICO</span><i />
          <span>ESTRATÉGIA</span><i />
          <span>DESIGN</span><i />
          <span>DESENVOLVIMENTO</span><i />
          <span>VALIDAÇÃO</span><i />
          <span>ENTREGA</span>
        </div>
      </section>

      <section className="skills-section home-container" id="competencias">
        <header className="home-section-header">
          <div><div className="home-kicker">03 · COMPETÊNCIAS E TECNOLOGIAS</div><h2>Base técnica para construir produtos completos</h2></div>
          <p>Competências organizadas por função, combinando desenvolvimento, produto, integrações e publicação em uma jornada única.</p>
        </header>

        <div className="skills-premium-layout">
          <aside className="skills-overview glass-card">
            <div className="skills-overview-glow" />
            <span className="skills-badge"><Boxes size={14} /> STACK MULTIDISCIPLINAR</span>
            <h3>Tecnologia aplicada com visão de negócio.</h3>
            <p>A escolha de cada ferramenta parte do objetivo do produto, da operação do cliente e da necessidade de manutenção futura.</p>
            <div className="capability-stats">
              {capabilityStats.map(([value, label]) => <article key={label}><strong>{value}</strong><span>{label}</span></article>)}
            </div>
            <div className="skills-principles">
              <span><CheckCircle2 size={15} /> Componentização e organização</span>
              <span><CheckCircle2 size={15} /> Integrações orientadas ao negócio</span>
              <span><CheckCircle2 size={15} /> Responsividade e acessibilidade</span>
              <span><CheckCircle2 size={15} /> Build, validação e documentação</span>
            </div>
          </aside>

          <div className="skills-grid">
            {skillGroups.map(({ icon: Icon, title, description, skills, accent }) => (
              <article className={`skill-card glass-card ${accent}`} key={title}>
                <div className="skill-card-head"><span className="skill-icon"><Icon size={21} /></span><GitBranch size={15} /></div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="skill-tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        </div>

        <div className="skills-note glass-card">
          <span>DECISÃO TÉCNICA OFICIAL</span>
          <strong>Este Portfolio Premium 2026 permanece desenvolvido em React + TypeScript + Vite.</strong>
          <p>Vue.js integra o repertório de estudos, enquanto a base homologada continua em React para preservar consistência, qualidade e velocidade de evolução.</p>
        </div>
      </section>

      <PortfolioShowcase />

      <section className="process-premium-section home-container" id="processo">
        <header className="home-section-header">
          <div><div className="home-kicker">05 · PROCESSO DE TRABALHO</div><h2>Uma jornada clara, validada e preparada para evoluir</h2></div>
          <p>Cada etapa possui objetivo, entrega e critério de aprovação para manter o projeto organizado do primeiro contato à publicação.</p>
        </header>

        <div className="process-premium-layout">
          <aside className="process-overview glass-card">
            <div className="process-overview-glow" />
            <span className="process-badge"><Compass size={14} /> METODOLOGIA ORIENTADA À ENTREGA</span>
            <h3>Menos improviso. Mais clareza em cada decisão.</h3>
            <p>O desenvolvimento acontece em ciclos objetivos. A base aprovada é preservada, cada evolução é validada e o resultado permanece pronto para crescer.</p>
            <div className="process-guarantees">
              <span><CheckCircle2 size={15} /> Escopo organizado por etapas</span>
              <span><CheckCircle2 size={15} /> Revisão antes de cada entrega</span>
              <span><CheckCircle2 size={15} /> Build de produção validado</span>
              <span><CheckCircle2 size={15} /> Documentação da evolução</span>
            </div>
            <a className="button button-primary" href="/contato">Iniciar diagnóstico <ArrowRight size={17} /></a>
          </aside>

          <div className="process-journey">
            {[
              { number: '01', icon: MessageCircle, title: 'Diagnóstico', text: 'Entendimento do negócio, público, objetivos, prioridades e cenário atual.', output: 'Briefing estruturado' },
              { number: '02', icon: Layers3, title: 'Arquitetura', text: 'Definição da solução, experiência, estrutura técnica e sequência de desenvolvimento.', output: 'Plano de execução' },
              { number: '03', icon: Code2, title: 'Desenvolvimento', text: 'Implementação incremental com componentes organizados e validações contínuas.', output: 'Versões funcionais' },
              { number: '04', icon: ClipboardCheck, title: 'Homologação', text: 'Revisão visual, funcional e responsiva antes da consolidação da nova base.', output: 'Etapa aprovada' },
              { number: '05', icon: Rocket, title: 'Entrega e evolução', text: 'Build final, documentação e preparação para publicação ou próxima fase.', output: 'Projeto pronto' },
            ].map(({ number, icon: Icon, title, text, output }) => (
              <article className="process-step glass-card" key={number}>
                <div className="process-step-marker"><span>{number}</span><i /></div>
                <div className="process-step-icon"><Icon size={21} /></div>
                <div className="process-step-copy"><h3>{title}</h3><p>{text}</p></div>
                <span className="process-output">{output}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-premium-section home-container glass-card" id="contato">
        <div className="contact-premium-glow contact-premium-glow-one" />
        <div className="contact-premium-glow contact-premium-glow-two" />
        <div className="contact-premium-copy">
          <span className="contact-status"><i /> DISPONÍVEL PARA NOVOS PROJETOS</span>
          <div className="home-kicker">06 · CONTATO E PRÓXIMO PASSO</div>
          <h2>Vamos transformar sua necessidade em uma solução profissional.</h2>
          <p>Conte brevemente o que precisa ser desenvolvido, melhorado ou estruturado. O primeiro passo será organizar o cenário e definir a direção técnica mais adequada.</p>
          <div className="contact-premium-actions">
            <a className="button button-primary" href="mailto:contato@juracimorais.dev?subject=Solicitação%20de%20proposta"><Send size={18} /> Solicitar proposta</a>
            <a className="button button-secondary" href="#projetos"><Layers3 size={18} /> Rever projetos</a>
          </div>
        </div>

        <aside className="contact-next-steps">
          <span className="contact-card-label">O QUE ACONTECE DEPOIS</span>
          <article><span><Mail size={18} /></span><div><strong>Você apresenta a necessidade</strong><p>Objetivo, prazo desejado e contexto do projeto.</p></div></article>
          <article><span><CalendarDays size={18} /></span><div><strong>Organizamos o diagnóstico</strong><p>Requisitos, prioridades e melhor formato de execução.</p></div></article>
          <article><span><Rocket size={18} /></span><div><strong>Definimos o próximo passo</strong><p>Proposta técnica, etapas e direção da solução.</p></div></article>
          <div className="contact-direct"><small>CANAL PRINCIPAL</small><a href="mailto:contato@juracimorais.dev">contato@juracimorais.dev <ArrowRight size={15} /></a></div>
        </aside>
      </section>

      <footer className="home-footer home-container">
        <div className="home-brand"><span>JM</span><div><strong>Juraci Morais</strong><small>Full Stack Developer</small></div></div>
        <p>Produtos digitais com estratégia, tecnologia e acabamento premium.</p>
        <div><a href="/cases">Case Studies</a><a href="/brand-book">Brand Book</a><a href="#inicio">Voltar ao topo</a></div>
      </footer>
      </main>
    </>
  )
}

export default HomePage;
