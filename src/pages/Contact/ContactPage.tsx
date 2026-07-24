import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Send, ShieldCheck } from 'lucide-react'
import { projectDetails } from '../../features/project-details/data/projectDetails'
import { createLead, type Lead } from '../../features/leads'
import '../../styles/contact.css'

type FormState = {
  name: string
  company: string
  whatsapp: string
  email: string
  project: string
  solution: string
  budget: string
  message: string
}

const initialForm: FormState = {
  name: '', company: '', whatsapp: '', email: '', project: '', solution: '', budget: '', message: '',
}

const solutions = ['Aplicativo para delivery', 'Sistema web personalizado', 'Site ou landing page', 'Automação comercial', 'Loja virtual', 'Outro projeto digital']

function getInitialProject() {
  return new URLSearchParams(window.location.search).get('projeto') || ''
}

function buildMessage(form: FormState) {
  const projectTitle = projectDetails.find((item) => item.slug === form.project)?.title || 'Não informado'
  return [
    'Olá! Gostaria de solicitar uma proposta.',
    '',
    `Nome: ${form.name}`,
    `Empresa: ${form.company || 'Não informada'}`,
    `WhatsApp: ${form.whatsapp}`,
    `E-mail: ${form.email}`,
    `Projeto de referência: ${projectTitle}`,
    `Solução desejada: ${form.solution}`,
    `Faixa de investimento: ${form.budget || 'A definir'}`,
    '',
    `Detalhes: ${form.message}`,
  ].join('\n')
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(() => ({ ...initialForm, project: getInitialProject() }))
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [registeredLead, setRegisteredLead] = useState<Lead | null>(null)

  useEffect(() => {
    document.title = 'Solicitar orçamento | Juraci Morais'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const message = useMemo(() => buildMessage(form), [form])
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(message)}`

  function update(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setSubmitted(false)
    setRegisteredLead(null)
  }

  function validate() {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) next.name = 'Informe seu nome.'
    if (!form.whatsapp.trim()) next.whatsapp = 'Informe um WhatsApp para contato.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Informe um e-mail válido.'
    if (!form.solution) next.solution = 'Selecione o tipo de solução.'
    if (form.message.trim().length < 20) next.message = 'Descreva o projeto com pelo menos 20 caracteres.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function registerLead() {
    if (registeredLead) return registeredLead
    const projectTitle = projectDetails.find((item) => item.slug === form.project)?.title || 'Nenhum projeto específico'
    const params = new URLSearchParams(window.location.search)
    const lead = createLead({
      ...form,
      projectTitle,
      budget: form.budget || 'A definir',
      source: params.get('origem') || params.get('utm_source') || (form.project ? 'Página de projeto' : 'Central de contato'),
    })
    setRegisteredLead(lead)
    return lead
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!validate()) return
    const lead = registerLead()
    setSubmitted(true)
    const subject = encodeURIComponent(`Solicitação de orçamento — ${lead.id}`)
    const body = encodeURIComponent(`${message}

Protocolo comercial: ${lead.id}`)
    window.location.href = `mailto:contato@juracimorais.dev?subject=${subject}&body=${body}`
  }

  function openWhatsapp(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!validate()) {
      event.preventDefault()
      return
    }
    const lead = registerLead()
    event.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(`${message}

Protocolo comercial: ${lead.id}`)}`
    setSubmitted(true)
  }

  return (
    <main className="contact-page" id="conteudo-principal" tabIndex={-1}>
      <div className="contact-ambient contact-ambient-one" />
      <div className="contact-ambient contact-ambient-two" />

      <section className="contact-hero home-container">
        <div>
          <span className="contact-kicker">ETAPA INICIAL · DIAGNÓSTICO SEM COMPROMISSO</span>
          <h1>Vamos transformar sua necessidade em um <em>projeto digital profissional.</em></h1>
          <p>Conte o que sua empresa precisa. As informações serão usadas para compreender o escopo e preparar uma proposta técnica e comercial alinhada ao seu objetivo.</p>
          <div className="contact-trust-row">
            <span><ShieldCheck size={17}/> Atendimento direto</span>
            <span><CheckCircle2 size={17}/> Escopo organizado</span>
            <span><CheckCircle2 size={17}/> Sem contratação automática</span>
          </div>
        </div>
        <aside className="contact-hero-card glass-card">
          <small>COMO FUNCIONA</small>
          <ol>
            <li><b>01</b><span><strong>Você envia as informações</strong><small>Objetivo, referência e necessidade principal.</small></span></li>
            <li><b>02</b><span><strong>O projeto é analisado</strong><small>Escopo, tecnologia e etapas são definidos.</small></span></li>
            <li><b>03</b><span><strong>Você recebe a proposta</strong><small>Valores, prazo e entregas com clareza.</small></span></li>
          </ol>
        </aside>
      </section>

      <section className="contact-layout home-container">
        <form className="contact-form glass-card" onSubmit={submit} noValidate>
          <div className="contact-form-heading">
            <span>SOLICITAÇÃO DE ORÇAMENTO</span>
            <h2>Conte sobre o seu projeto</h2>
            <p>Os campos essenciais ajudam a preparar um primeiro diagnóstico mais preciso.</p>
          </div>

          <div className="contact-fields-grid">
            <label>Nome completo *<input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Como podemos chamar você?" aria-invalid={Boolean(errors.name)} />{errors.name && <small>{errors.name}</small>}</label>
            <label>Empresa ou marca<input value={form.company} onChange={(e) => update('company', e.target.value)} placeholder="Nome da empresa" /></label>
            <label>WhatsApp *<input value={form.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} placeholder="(00) 00000-0000" aria-invalid={Boolean(errors.whatsapp)} />{errors.whatsapp && <small>{errors.whatsapp}</small>}</label>
            <label>E-mail *<input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="voce@empresa.com" aria-invalid={Boolean(errors.email)} />{errors.email && <small>{errors.email}</small>}</label>
            <label>Projeto de referência<select value={form.project} onChange={(e) => update('project', e.target.value)}><option value="">Nenhum projeto específico</option>{projectDetails.map((project) => <option key={project.slug} value={project.slug}>{project.title}</option>)}</select></label>
            <label>Tipo de solução *<select value={form.solution} onChange={(e) => update('solution', e.target.value)} aria-invalid={Boolean(errors.solution)}><option value="">Selecione uma solução</option>{solutions.map((solution) => <option key={solution}>{solution}</option>)}</select>{errors.solution && <small>{errors.solution}</small>}</label>
            <label className="contact-field-wide">Faixa de investimento<select value={form.budget} onChange={(e) => update('budget', e.target.value)}><option value="">Ainda não defini</option><option>Até R$ 1.500</option><option>De R$ 1.500 a R$ 3.000</option><option>De R$ 3.000 a R$ 6.000</option><option>Acima de R$ 6.000</option></select></label>
            <label className="contact-field-wide">Detalhes do projeto *<textarea value={form.message} onChange={(e) => update('message', e.target.value)} placeholder="Explique o que precisa, quem utilizará a solução e qual resultado deseja alcançar." rows={7} aria-invalid={Boolean(errors.message)} />{errors.message && <small>{errors.message}</small>}</label>
          </div>

          <div className="contact-form-actions">
            <button className="contact-submit" type="submit"><Send size={18}/> Preparar solicitação <ArrowRight size={17}/></button>
            <span>Ao continuar, seu aplicativo de e-mail será aberto com a solicitação preenchida.</span>
          </div>
          {submitted && <div className="contact-success" role="status"><CheckCircle2 size={19}/><div><strong>Solicitação registrada{registeredLead ? ` — ${registeredLead.id}` : '.'}</strong><span>O contato já está disponível na Central Comercial. Revise a mensagem e confirme o envio.</span></div></div>}
        </form>

        <aside className="contact-sidebar">
          <article className="contact-channel-card glass-card">
            <small>ATENDIMENTO ALTERNATIVO</small><h3>Prefere usar o WhatsApp?</h3><p>Preencha o formulário para organizar as informações e depois envie a mensagem pronta pelo WhatsApp.</p>
            <a href={whatsapp} target="_blank" rel="noreferrer" onClick={openWhatsapp}><MessageCircle size={19}/> Enviar pelo WhatsApp <ArrowRight size={16}/></a>
          </article>
          <article className="contact-channel-card glass-card"><Mail size={22}/><small>CONTATO DIRETO</small><h3>contato@juracimorais.dev</h3><p>Canal oficial para propostas, parcerias e projetos profissionais.</p></article>
          <article className="contact-note"><ShieldCheck size={19}/><p><strong>Privacidade e transparência</strong>As informações não são publicadas e nenhuma contratação ocorre sem aprovação do escopo.</p></article>
          <a className="contact-admin-link" href="/admin/leads">Acessar Central Comercial <ArrowRight size={15}/></a>
        </aside>
      </section>
    </main>
  )
}

export default ContactPage
