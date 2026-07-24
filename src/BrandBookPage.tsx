import { AlertCircle, Aperture, ArrowRight, Boxes, Braces, Camera, Check, CheckCircle2, Code2, Cpu, Download, ExternalLink, Image, Layers3, Mail, Monitor, Palette, Search, ShieldCheck, Smartphone, Sparkles, SunMedium, Tablet, User, Workflow } from 'lucide-react'
import './styles/app.css'

const colors = [
  { name: 'Midnight', hex: '#070A14', use: 'Fundo principal' },
  { name: 'Electric Blue', hex: '#3B82F6', use: 'Ações e destaques' },
  { name: 'Violet', hex: '#7C3AED', use: 'Glow e profundidade' },
  { name: 'Ice White', hex: '#F8FAFC', use: 'Texto principal' },
  { name: 'Soft Gray', hex: '#CBD5E1', use: 'Texto secundário' },
  { name: 'Success', hex: '#22C55E', use: 'Status positivos' },
]

const spacing = ['08', '16', '24', '32', '48', '64', '96']

function BrandBookPage() {
  return (
    <main className="brandbook-shell" id="conteudo-principal">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <section className="hero section-frame">
        <div className="eyebrow"><Sparkles size={16} /> DIREÇÃO DE ARTE OFICIAL</div>
        <h1>Uma identidade criada para transmitir <span>tecnologia, confiança e alto valor.</span></h1>
        <p>
          Sistema visual do portfólio de Juraci Morais — Full Stack Developer. Uma base premium, consistente e escalável para todas as próximas páginas, mockups e materiais comerciais.
        </p>
        <div className="hero-actions">
          <a href="#sistema" className="button button-primary">Explorar sistema visual <ArrowRight size={18} /></a>
          <a href="#componentes" className="button button-secondary">Ver componentes</a>
        </div>
        <div className="hero-metrics">
          <article><strong>12</strong><span>colunas no grid</span></article>
          <article><strong>24px</strong><span>raio principal</span></article>
          <article><strong>08px</strong><span>base de espaçamento</span></article>
          <article><strong>AA</strong><span>contraste visual</span></article>
        </div>
      </section>

      <section className="section-frame manifesto-grid">
        <article className="glass-card manifesto-main">
          <div className="section-kicker">01 · POSICIONAMENTO</div>
          <h2>Especialista em soluções digitais de alto padrão.</h2>
          <p>A marca deixa de se apresentar apenas como “freelancer” e passa a comunicar estratégia, arquitetura, execução e resultados.</p>
          <div className="pill-row">
            <span>Full Stack Development</span><span>Arquitetura de Sistemas</span><span>IA e Automação</span><span>Integrações</span>
          </div>
        </article>
        <article className="glass-card quote-card">
          <span className="quote-mark">“</span>
          <p>Se o portfólio já demonstra este nível de cuidado, o cliente entende que o projeto também será conduzido com excelência.</p>
          <small>Princípio central da identidade</small>
        </article>
      </section>

      <section className="section-frame" id="sistema">
        <header className="section-header">
          <div><div className="section-kicker">02 · SISTEMA DE CORES</div><h2>Paleta premium e tecnológica</h2></div>
          <p>Azul transmite confiança. Violeta adiciona inovação. O fundo grafite cria profundidade sem recorrer ao preto absoluto.</p>
        </header>
        <div className="color-grid">
          {colors.map((color) => (
            <article className="color-card glass-card" key={color.hex}>
              <div className="color-sample" style={{ background: color.hex }} />
              <strong>{color.name}</strong>
              <code>{color.hex}</code>
              <span>{color.use}</span>
            </article>
          ))}
        </div>
        <div className="gradient-showcase glass-card">
          <div><span>GRADIENTE OFICIAL</span><strong>Electric Blue → Violet</strong><code>linear-gradient(135deg, #3B82F6 0%, #7C3AED 100%)</code></div>
          <div className="gradient-orb" />
        </div>
      </section>

      <section className="section-frame typography-section">
        <header className="section-header">
          <div><div className="section-kicker">03 · TIPOGRAFIA</div><h2>Hierarquia clara e editorial</h2></div>
          <p>Sora para impacto, Manrope para estrutura e Inter para leitura contínua.</p>
        </header>
        <div className="type-grid">
          <article className="glass-card type-display"><span>SORA · EXTRA BOLD</span><h3>Design que comunica valor.</h3><small>Títulos principais · 48–80px</small></article>
          <article className="glass-card type-manrope"><span>MANROPE · SEMIBOLD</span><h3>Soluções digitais com estratégia.</h3><small>Subtítulos · 24–36px</small></article>
          <article className="glass-card type-inter"><span>INTER · REGULAR</span><p>Textos objetivos, legíveis e com excelente ritmo visual para propostas, cases e descrições de serviços.</p><small>Texto · 16–18px</small></article>
        </div>
      </section>

      <section className="section-frame" id="componentes">
        <header className="section-header">
          <div><div className="section-kicker">04 · BIBLIOTECA DE COMPONENTES</div><h2>Sistema reutilizável e documentado</h2></div>
          <p>Componentes prontos para uso nas próximas páginas, com estados, variações e comportamento responsivo.</p>
        </header>
        <div className="component-grid">
          <article className="glass-card component-card">
            <Palette size={28} />
            <h3>Glass Card</h3><p>Superfícies translúcidas, borda suave e sombra azulada.</p>
            <div className="mini-card">Conteúdo premium</div>
          </article>
          <article className="glass-card component-card">
            <Layers3 size={28} />
            <h3>Botões</h3><p>Ações claras com estados primário, secundário e ghost.</p>
            <div className="button-stack"><button className="button button-primary">Primário</button><button className="button button-secondary">Secundário</button></div>
          </article>
          <article className="glass-card component-card">
            <Boxes size={28} />
            <h3>Badges</h3><p>Rótulos de tecnologia, status e categoria.</p>
            <div className="pill-row"><span>React</span><span>TypeScript</span><span>Firebase</span></div>
          </article>
        </div>
      </section>

      <section className="section-frame library-section">
        <div className="library-grid">
          <article className="glass-card library-panel">
            <div className="component-label">BOTÕES</div>
            <h3>Ações e hierarquia</h3>
            <div className="showcase-row">
              <button className="button button-primary">Primário <ArrowRight size={17} /></button>
              <button className="button button-secondary">Secundário</button>
              <button className="button button-ghost">Ghost</button>
              <button className="button button-primary" disabled>Desabilitado</button>
            </div>
          </article>

          <article className="glass-card library-panel">
            <div className="component-label">FORMULÁRIOS</div>
            <h3>Campos e busca</h3>
            <label className="field-label">E-mail profissional</label>
            <div className="input-shell"><Mail size={18}/><input placeholder="nome@empresa.com" /></div>
            <div className="input-shell input-search"><Search size={18}/><input placeholder="Buscar projetos, tecnologias..." /></div>
          </article>

          <article className="glass-card library-panel">
            <div className="component-label">STATUS</div>
            <h3>Badges e feedback</h3>
            <div className="status-stack">
              <div className="alert alert-success"><CheckCircle2 size={18}/><span><strong>Projeto publicado</strong><small>Build validado com sucesso.</small></span></div>
              <div className="alert alert-info"><AlertCircle size={18}/><span><strong>Em desenvolvimento</strong><small>Atualização em andamento.</small></span></div>
            </div>
            <div className="pill-row"><span className="badge-success">Concluído</span><span>Em revisão</span><span className="badge-warning">Prioridade</span></div>
          </article>

          <article className="glass-card library-panel profile-panel">
            <div className="component-label">PERFIL E DADOS</div>
            <h3>Avatar, métricas e ações</h3>
            <div className="profile-row">
              <div className="avatar"><User size={24}/></div>
              <div><strong>Juraci Morais</strong><span>Full Stack Developer</span></div>
              <button className="icon-button" aria-label="Baixar currículo"><Download size={19}/></button>
            </div>
            <div className="stats-row"><div><strong>24+</strong><span>Projetos</span></div><div><strong>08</strong><span>Tecnologias</span></div><div><strong>100%</strong><span>Responsivo</span></div></div>
          </article>
        </div>
      </section>


      <section className="section-frame mockups-section" id="mockups">
        <header className="section-header">
          <div><div className="section-kicker">05 · MOCKUPS OFICIAIS</div><h2>Apresentações que valorizam cada projeto</h2></div>
          <p>Modelos visuais padronizados para exibir sistemas, landing pages e aplicativos com contexto, profundidade e acabamento premium.</p>
        </header>

        <div className="mockup-stage glass-card">
          <div className="browser-mockup">
            <div className="browser-bar"><span/><span/><span/><div>juracimorais.dev/projetos</div></div>
            <div className="browser-content">
              <div className="browser-copy">
                <span>CASE EM DESTAQUE</span>
                <h3>Experiências digitais com arquitetura e resultado.</h3>
                <p>Estrutura preparada para apresentar desafio, processo, tecnologias e impacto de cada solução.</p>
                <button className="button button-primary">Ver estudo de caso <ExternalLink size={16}/></button>
              </div>
              <div className="browser-visual">
                <div className="visual-sidebar"><i/><i/><i/><i/></div>
                <div className="visual-dashboard">
                  <div className="visual-top"><span/><span/><span/></div>
                  <div className="visual-chart"><b/><b/><b/><b/><b/><b/></div>
                  <div className="visual-cards"><span/><span/><span/></div>
                </div>
              </div>
            </div>
          </div>

          <div className="device-stack">
            <div className="tablet-device">
              <div className="device-camera"/>
              <div className="tablet-screen">
                <div className="app-header"><span>JM</span><i/></div>
                <strong>Projetos que transformam ideias em produtos.</strong>
                <div className="app-banner"/>
                <div className="app-lines"><i/><i/><i/></div>
              </div>
            </div>
            <div className="phone-device">
              <div className="phone-notch"/>
              <div className="phone-screen">
                <div className="mobile-brand">JM</div>
                <small>PORTFÓLIO PREMIUM</small>
                <strong>Soluções digitais de alto padrão.</strong>
                <div className="mobile-card"><span/><span/><span/></div>
                <div className="mobile-button">Explorar projetos</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mockup-guidelines">
          <article className="glass-card"><Monitor size={24}/><div><strong>Desktop</strong><span>Cases completos, dashboards e plataformas.</span></div></article>
          <article className="glass-card"><Tablet size={24}/><div><strong>Tablet</strong><span>Responsividade e experiências híbridas.</span></div></article>
          <article className="glass-card"><Smartphone size={24}/><div><strong>Mobile</strong><span>Aplicativos, delivery e jornadas rápidas.</span></div></article>
        </div>
      </section>


      <section className="section-frame photography-section" id="fotografia">
        <header className="section-header">
          <div><div className="section-kicker">06 · GUIA FOTOGRÁFICO</div><h2>Imagens com direção, contexto e intenção</h2></div>
          <p>A fotografia oficial combina tecnologia, presença humana e ambientes reais. O objetivo é transmitir domínio técnico sem perder proximidade e autenticidade.</p>
        </header>

        <div className="photo-hero glass-card">
          <div className="photo-scene photo-scene-main">
            <div className="photo-overlay"/>
            <div className="photo-person"><span/><i/><b/></div>
            <div className="photo-desk"><span/><i/><b/></div>
            <div className="photo-code"><span/><span/><span/><span/></div>
            <div className="photo-caption"><small>RETRATO DE MARCA</small><strong>Profissional em ação, ambiente real e luz controlada.</strong></div>
          </div>
          <div className="photo-direction">
            <span className="photo-tag"><Camera size={16}/> DIREÇÃO OFICIAL</span>
            <h3>Tecnologia com presença humana.</h3>
            <p>Priorizar enquadramentos que revelem processo, raciocínio e confiança. O profissional deve aparecer integrado ao projeto, nunca posado de forma artificial.</p>
            <div className="photo-specs">
              <div><strong>16:9</strong><span>Hero e cases</span></div>
              <div><strong>4:5</strong><span>Retratos</span></div>
              <div><strong>1:1</strong><span>Cards sociais</span></div>
            </div>
          </div>
        </div>

        <div className="photo-grid">
          <article className="photo-card glass-card">
            <div className="photo-scene photo-workspace"><div className="workspace-screen"/><div className="workspace-keyboard"/><div className="workspace-light"/></div>
            <div><span>AMBIENTES</span><h3>Workspace real e organizado</h3><p>Mesas limpas, telas com projetos reais, luz lateral e profundidade de campo suave.</p></div>
          </article>
          <article className="photo-card glass-card">
            <div className="photo-scene photo-detail"><div className="detail-hand"/><div className="detail-device"/><div className="detail-glow"/></div>
            <div><span>DETALHES</span><h3>Processo e execução</h3><p>Mãos, dispositivos, anotações e interfaces reforçam precisão e domínio técnico.</p></div>
          </article>
          <article className="photo-card glass-card">
            <div className="photo-scene photo-portrait"><div className="portrait-head"/><div className="portrait-body"/><div className="portrait-rim"/></div>
            <div><span>RETRATOS</span><h3>Confiança sem rigidez</h3><p>Expressão natural, postura segura, fundo escuro e recorte de luz azul ou violeta.</p></div>
          </article>
        </div>

        <div className="photography-rules">
          <article className="glass-card"><Aperture size={22}/><div><strong>Profundidade</strong><span>Fundo suave, assunto nítido e camadas visuais.</span></div></article>
          <article className="glass-card"><SunMedium size={22}/><div><strong>Iluminação</strong><span>Luz lateral neutra com recorte azul discreto.</span></div></article>
          <article className="glass-card"><Image size={22}/><div><strong>Tratamento</strong><span>Contraste premium, tons frios e pele natural.</span></div></article>
        </div>

        <div className="do-dont-grid">
          <article className="glass-card do-card"><span><CheckCircle2 size={18}/> USAR</span><p>Ambientes reais, composição limpa, elementos tecnológicos, expressão natural e espaço negativo para títulos.</p></article>
          <article className="glass-card dont-card"><span><AlertCircle size={18}/> EVITAR</span><p>Fotos genéricas de banco, poses artificiais, excesso de neon, filtros pesados, fundos poluídos e telas com conteúdo ilegível.</p></article>
        </div>
      </section>

      <section className="section-frame spacing-grid-section">
        <article className="glass-card">
          <div className="section-kicker">07 · ESPAÇAMENTO</div>
          <h2>Sistema baseado em 8 pixels</h2>
          <div className="spacing-scale">
            {spacing.map((item, index) => <div key={item}><span style={{ width: `${28 + index * 28}px` }} /><strong>{item}px</strong></div>)}
          </div>
        </article>
        <article className="glass-card grid-demo">
          <div className="section-kicker">08 · GRID</div>
          <h2>12 colunas, alinhamento preciso</h2>
          <div className="columns">{Array.from({ length: 12 }).map((_, i) => <span key={i}>{i + 1}</span>)}</div>
          <p>Margens generosas e respiro controlado reforçam a percepção premium.</p>
        </article>
      </section>

      <section className="section-frame">
        <header className="section-header">
          <div><div className="section-kicker">09 · PRINCÍPIOS</div><h2>Personalidade da marca</h2></div>
          <p>Cada escolha visual deve reforçar estes seis pilares.</p>
        </header>
        <div className="principles-grid">
          {[
            [Code2, 'Tecnologia', 'Atual, confiável e orientada a soluções.'],
            [Sparkles, 'Premium', 'Elegância sem excessos visuais.'],
            [ShieldCheck, 'Confiança', 'Organização e acabamento impecáveis.'],
            [Cpu, 'Inovação', 'IA, automação e integração como diferenciais.'],
            [Workflow, 'Processo', 'Clareza do briefing à entrega.'],
            [Braces, 'Arquitetura', 'Código limpo, escalável e sustentável.'],
          ].map(([Icon, title, text]) => {
            const I = Icon as typeof Code2
            return <article className="glass-card principle-card" key={String(title)}><I size={24}/><h3>{String(title)}</h3><p>{String(text)}</p></article>
          })}
        </div>
      </section>

      <section className="section-frame final-panel glass-card">
        <div>
          <div className="section-kicker">ETAPA 1.4 CONCLUÍDA</div>
          <h2>Guia fotográfico oficial pronto para manter consistência em toda a comunicação.</h2>
          <p>Direção de imagem, enquadramentos, iluminação, tratamento e regras de uso agora estão documentados para retratos, cases e materiais comerciais.</p>
        </div>
        <div className="checklist">
          {['Direção fotográfica definida', 'Proporções documentadas', 'Regras de luz e tratamento', 'Usos e restrições validados'].map(item => <span key={item}><Check size={17}/>{item}</span>)}
        </div>
      </section>

      <footer>Juraci Morais · Design System Premium 2026 · ETAPA 1.4</footer>
    </main>
  )
}

export default BrandBookPage
