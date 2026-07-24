import {
  AppWindow,
  ArrowDown,
  BarChart3,
  Blocks,
  Bot,
  CheckCircle2,
  CircleDollarSign,
  Code2,
  Database,
  Gauge,
  Layers3,
  LayoutDashboard,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  Rocket,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Workflow,
} from "lucide-react";
import {
  CaseStudyCta,
  FeatureCard,
  MetricCard,
  QuoteCard,
  SectionHeading,
  TimelineItem,
} from "../components";
import { getCaseStudyBySlug } from "../data/caseRegistry";
import CaseStudyLayout from "./CaseStudyLayout";

const whiteLabelPremium = getCaseStudyBySlug("white-label-premium");

const architectureItems = [
  {
    icon: MonitorSmartphone,
    title: "Aplicativo do cliente",
    description:
      "Experiência responsiva para catálogo, carrinho, checkout e acompanhamento do pedido.",
  },
  {
    icon: LayoutDashboard,
    title: "Painel operacional",
    description:
      "Central para recebimento, organização e atualização dos pedidos em tempo real.",
  },
  {
    icon: Settings2,
    title: "Portal de personalização",
    description:
      "Ambiente orientado para identidade visual, catálogo, horários e configurações.",
  },
  {
    icon: BarChart3,
    title: "Operação comercial",
    description:
      "Landing page, demonstrações, planos, captação de leads e acompanhamento de vendas.",
  },
];

const technologies = [
  { icon: Code2, name: "React + TypeScript", detail: "Interface e regras" },
  { icon: Database, name: "Firebase", detail: "Dados e autenticação" },
  { icon: MessageCircle, name: "WhatsApp", detail: "Pedidos e comunicação" },
  { icon: Blocks, name: "Design System", detail: "Consistência visual" },
  { icon: Gauge, name: "Vite", detail: "Build e performance" },
  { icon: ShieldCheck, name: "Arquitetura modular", detail: "Segurança evolutiva" },
];

export function WhiteLabelPremium() {
  if (!whiteLabelPremium) {
    return (
      <main className="not-found-page">
        <h1>Case study não encontrado</h1>
      </main>
    );
  }

  return (
    <CaseStudyLayout caseStudy={whiteLabelPremium}>
      <header className="wlp-hero">
        <div className="wlp-hero__content">
          <div className="wlp-hero__eyebrow">
            <span />
            CASE STUDY 01 · PRODUTO AUTORAL
          </div>

          <h1 id="white-label-premium-title">
            White Label
            <strong> Premium</strong>
          </h1>

          <p className="wlp-hero__lead">{whiteLabelPremium.subtitle}</p>

          <div className="wlp-hero__tags">
            {whiteLabelPremium.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <a className="wlp-scroll-link" href="#visao-geral">
            Explorar o projeto
            <ArrowDown size={17} />
          </a>
        </div>

        <div className="wlp-hero__visual" aria-label="Representação visual da plataforma">
          <div className="wlp-dashboard">
            <div className="wlp-dashboard__sidebar">
              <span className="wlp-dashboard__logo">
                <Sparkles size={16} />
              </span>
              {[Store, ShoppingBag, BarChart3, Settings2].map((Icon, index) => (
                <span key={index}>
                  <Icon size={15} />
                </span>
              ))}
            </div>

            <div className="wlp-dashboard__main">
              <div className="wlp-dashboard__top">
                <div>
                  <small>Visão geral</small>
                  <strong>Operação White Label</strong>
                </div>
                <span>JM</span>
              </div>

              <div className="wlp-dashboard__metrics">
                <div><small>Pedidos</small><strong>248</strong></div>
                <div><small>Conversão</small><strong>8,4%</strong></div>
                <div><small>Status</small><strong>Ativo</strong></div>
              </div>

              <div className="wlp-dashboard__chart">
                {[42, 60, 48, 78, 65, 92, 84].map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>

          <div className="wlp-floating-card wlp-floating-card--one">
            <CheckCircle2 size={15} />
            Fluxo homologado
          </div>

          <div className="wlp-floating-card wlp-floating-card--two">
            <Smartphone size={15} />
            Experiência responsiva
          </div>
        </div>
      </header>

      <section className="wlp-metrics" aria-label="Métricas do projeto">
        <MetricCard value="24+" label="Módulos estruturados" detail="Comercial e operacional" />
        <MetricCard value="04" label="Demos oficiais" detail="Nichos prioritários" />
        <MetricCard value="100%" label="Responsivo" detail="Desktop, tablet e celular" />
        <MetricCard value="360°" label="Visão de produto" detail="Da venda à operação" />
      </section>

      <section className="cs-section cs-overview" id="visao-geral">
        <SectionHeading
          eyebrow="01 · VISÃO GERAL"
          title="Um produto digital pensado como ecossistema."
          description="O White Label Premium conecta apresentação comercial, demonstração do produto, personalização, pedidos e administração em uma única arquitetura."
        />

        <div className="cs-overview__grid">
          <article className="cs-overview__profile">
            <span className="cs-overview__avatar">JM</span>
            <small>RESPONSABILIDADE NO PROJETO</small>
            <h3>Juraci Morais</h3>
            <p>Full Stack Developer</p>

            <div>
              <span>Produto</span>
              <span>UX/UI</span>
              <span>Frontend</span>
              <span>Arquitetura</span>
            </div>
          </article>

          <article className="cs-overview__statement">
            <span>PROBLEMA TRANSFORMADO EM PRODUTO</span>
            <h3>
              Não entregar apenas código. Estruturar uma solução preparada para
              representar marcas e sustentar operações reais.
            </h3>
            <p>
              A plataforma foi projetada para reduzir a distância entre uma boa
              ideia e um aplicativo profissional pronto para demonstração,
              personalização e uso comercial.
            </p>
          </article>

          <FeatureCard
            icon={Layers3}
            title="Base reutilizável"
            description="Uma arquitetura capaz de gerar experiências diferentes sem duplicar o núcleo do produto."
          />

          <FeatureCard
            icon={Palette}
            title="Identidade própria"
            description="Cada estabelecimento recebe marca, cores, catálogo e comunicação coerentes com seu público."
          />

          <FeatureCard
            icon={Workflow}
            title="Processo organizado"
            description="Etapas documentadas para implantação, validação, publicação e evolução."
          />
        </div>
      </section>

      <section className="cs-section">
        <SectionHeading
          eyebrow="02 · DESAFIO"
          title="Transformar complexidade técnica em uma experiência simples."
          description="A solução precisava atender clientes, consumidores e operação interna sem perder clareza, velocidade ou consistência."
        />

        <div className="cs-challenge-grid">
          <article className="cs-challenge-card cs-challenge-card--featured">
            <span><Rocket size={20} /></span>
            <h3>O desafio principal</h3>
            <p>
              Construir uma plataforma comercialmente atraente e tecnicamente
              sustentável, permitindo personalizações profundas sem comprometer
              a estabilidade da base.
            </p>

            <ul>
              <li><CheckCircle2 size={16} /> Múltiplos nichos e identidades</li>
              <li><CheckCircle2 size={16} /> Fluxo completo de pedidos</li>
              <li><CheckCircle2 size={16} /> Administração simplificada</li>
              <li><CheckCircle2 size={16} /> Evolução sem retrabalho estrutural</li>
            </ul>
          </article>

          <FeatureCard
            icon={Store}
            title="Negócios locais"
            description="Uma solução acessível para pequenos estabelecimentos que precisam profissionalizar o delivery."
          />
          <FeatureCard
            icon={ShoppingBag}
            title="Jornada de compra"
            description="Catálogo, carrinho e checkout organizados para reduzir atritos na conversão."
          />
          <FeatureCard
            icon={Bot}
            title="Automação comercial"
            description="Captação, acompanhamento e comunicação preparados para uma operação enxuta."
          />
          <FeatureCard
            icon={CircleDollarSign}
            title="Produto vendável"
            description="A tecnologia apresentada como proposta de valor clara, demonstrável e comercializável."
          />
        </div>
      </section>

      <section className="cs-section">
        <SectionHeading
          eyebrow="03 · ARQUITETURA"
          title="Uma base modular para diferentes marcas e operações."
          description="Cada camada possui responsabilidade definida e pode evoluir sem comprometer o restante do ecossistema."
        />

        <div className="cs-architecture">
          <div className="cs-architecture__core">
            <span><AppWindow size={28} /></span>
            <small>NÚCLEO DO PRODUTO</small>
            <strong>White Label Premium</strong>
            <p>Configuração, dados, regras e identidade centralizados.</p>
          </div>

          <div className="cs-architecture__connections">
            {architectureItems.map(({ icon: Icon, title, description }) => (
              <article key={title}>
                <span><Icon size={20} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-section">
        <SectionHeading
          eyebrow="04 · PROCESSO"
          title="Decisões orientadas por produto, não apenas por telas."
          description="O desenvolvimento foi dividido em ciclos que reduzem risco e permitem homologação contínua."
        />

        <div className="cs-timeline">
          <TimelineItem
            number="01"
            label="DESCOBERTA"
            title="Estratégia e requisitos"
            description="Definição de público, proposta de valor, planos, fluxos e prioridades do produto."
          />
          <TimelineItem
            number="02"
            label="FUNDAÇÃO"
            title="Arquitetura e design system"
            description="Criação da base visual, técnica e modular usada por todas as experiências."
          />
          <TimelineItem
            number="03"
            label="CONSTRUÇÃO"
            title="Aplicativos e operação"
            description="Implementação dos demos, checkout, pedidos, painéis e integrações."
          />
          <TimelineItem
            number="04"
            label="HOMOLOGAÇÃO"
            title="Testes e refinamento"
            description="Validação incremental de navegação, responsividade, mensagens e build."
          />
          <TimelineItem
            number="05"
            label="EVOLUÇÃO"
            title="Portal e escalabilidade"
            description="Preparação da plataforma para personalização orientada e novos modelos."
          />
        </div>
      </section>

      <section className="cs-section">
        <SectionHeading
          eyebrow="05 · TECNOLOGIA"
          title="Stack escolhida para velocidade, manutenção e evolução."
          description="As ferramentas foram selecionadas para equilibrar experiência, segurança e produtividade."
        />

        <div className="cs-tech-grid">
          {technologies.map(({ icon: Icon, name, detail }) => (
            <article key={name}>
              <span><Icon size={21} /></span>
              <div>
                <strong>{name}</strong>
                <small>{detail}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cs-section">
        <SectionHeading
          eyebrow="06 · RESULTADO"
          title="Uma plataforma preparada para demonstrar valor antes da venda."
          description="O resultado combina produto funcional, estratégia comercial e uma base pronta para expansão."
        />

        <div className="cs-results-grid">
          <div className="cs-results-list">
            {[
              "Central oficial de demonstrações",
              "Aplicativos funcionais por nicho",
              "Painel de acompanhamento de pedidos",
              "CRM e fluxo comercial integrados",
              "Identidade visual personalizável",
              "Arquitetura preparada para portal do cliente",
            ].map((result) => (
              <div key={result}>
                <CheckCircle2 size={18} />
                <span>{result}</span>
              </div>
            ))}
          </div>

          <QuoteCard
            author="Juraci Morais"
            role="Full Stack Developer · Produto Autoral"
          >
            O principal resultado não é apenas uma interface bonita. É uma base
            de produto que conecta estratégia, tecnologia e operação em uma
            experiência comercialmente demonstrável.
          </QuoteCard>
        </div>
      </section>

      <CaseStudyCta
        title="Conheça os próximos projetos do portfólio."
        description="A mesma estrutura profissional será utilizada para documentar cada produto, decisão e resultado."
        primaryLabel="Ver todos os case studies"
        primaryHref="/cases"
        secondaryLabel="Voltar ao portfólio"
        secondaryHref="/"
      />
    </CaseStudyLayout>
  );
}

export default WhiteLabelPremium;