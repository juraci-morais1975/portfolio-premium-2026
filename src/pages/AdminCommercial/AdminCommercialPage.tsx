import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, BarChart3, BriefcaseBusiness, CheckCircle2, CircleDollarSign, Clock3, Mail, MessageCircle, Target, TrendingUp, UsersRound } from 'lucide-react'
import { listLeads, subscribeToLeads, type Lead, type LeadStatus } from '../../features/leads'
import '../../styles/admin-commercial.css'

const activeStatuses: LeadStatus[] = ['Em análise', 'Contatado', 'Proposta enviada', 'Em negociação']
const funnelStatuses: LeadStatus[] = ['Novo', 'Em análise', 'Contatado', 'Proposta enviada', 'Em negociação', 'Convertido']

function formatDate(value: string) {
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(value))
}

function countBy(leads: Lead[], getter: (lead: Lead) => string) {
  return Object.entries(leads.reduce<Record<string, number>>((acc, lead) => {
    const key = getter(lead) || 'Não informado'
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})).sort((a, b) => b[1] - a[1])
}

export function AdminCommercialPage() {
  const [leads, setLeads] = useState<Lead[]>(listLeads)

  useEffect(() => {
    document.title = 'Painel Comercial | Juraci Morais'
    const refresh = () => setLeads(listLeads())
    return subscribeToLeads(refresh)
  }, [])

  const metrics = useMemo(() => {
    const converted = leads.filter((lead) => lead.status === 'Convertido').length
    const active = leads.filter((lead) => activeStatuses.includes(lead.status)).length
    const proposals = leads.filter((lead) => ['Proposta enviada', 'Em negociação'].includes(lead.status)).length
    return {
      total: leads.length,
      new: leads.filter((lead) => lead.status === 'Novo').length,
      active,
      proposals,
      converted,
      conversion: leads.length ? Math.round((converted / leads.length) * 100) : 0,
      highPriority: leads.filter((lead) => lead.priority === 'Alta' && lead.status !== 'Encerrado').length,
    }
  }, [leads])

  const funnel = useMemo(() => funnelStatuses.map((status) => ({ status, value: leads.filter((lead) => lead.status === status).length })), [leads])
  const projects = useMemo(() => countBy(leads, (lead) => lead.projectTitle).slice(0, 5), [leads])
  const budgets = useMemo(() => countBy(leads, (lead) => lead.budget).slice(0, 5), [leads])
  const priorities = useMemo(() => leads.filter((lead) => lead.priority === 'Alta' && !['Convertido', 'Encerrado'].includes(lead.status)).slice(0, 5), [leads])
  const recent = useMemo(() => leads.slice(0, 6), [leads])
  const maxGroupValue = Math.max(1, ...projects.map(([, value]) => value), ...budgets.map(([, value]) => value))

  return <main className="commercial-dashboard" id="conteudo-principal" tabIndex={-1}>
    <header className="commercial-topbar">
      <a href="/admin/comercial" className="commercial-brand"><span>JM</span><div><strong>Painel Comercial</strong><small>Portfólio Premium · v4.3</small></div></a>
      <nav><a className="active" href="/admin/comercial"><BarChart3 size={17}/> Visão geral</a><a href="/admin/leads"><UsersRound size={17}/> Gestão de leads</a><a href="/contato"><ArrowRight size={17}/> Formulário</a></nav>
    </header>

    <section className="commercial-shell">
      <div className="commercial-heading"><div><span>ETAPA 4.3 · GESTÃO DE OPORTUNIDADES</span><h1>Painel Comercial</h1><p>Visão executiva das oportunidades captadas pelo portfólio, do primeiro contato à conversão.</p></div><div className="commercial-live"><i/> Atualização automática</div></div>

      <section className="commercial-kpis">
        <article><UsersRound/><span>Total de leads</span><strong>{metrics.total}</strong><small>{metrics.new} novos contatos</small></article>
        <article><TrendingUp/><span>Em andamento</span><strong>{metrics.active}</strong><small>Oportunidades ativas</small></article>
        <article><BriefcaseBusiness/><span>Propostas abertas</span><strong>{metrics.proposals}</strong><small>Enviadas ou negociando</small></article>
        <article><CheckCircle2/><span>Convertidos</span><strong>{metrics.converted}</strong><small>{metrics.conversion}% de conversão</small></article>
        <article><Target/><span>Alta prioridade</span><strong>{metrics.highPriority}</strong><small>Demandam acompanhamento</small></article>
      </section>

      <div className="commercial-grid commercial-grid-main">
        <section className="commercial-card funnel-card"><header><div><span>FUNIL COMERCIAL</span><h2>Evolução das oportunidades</h2></div><a href="/admin/leads">Gerenciar leads <ArrowRight size={16}/></a></header><div className="funnel-list">{funnel.map((item, index) => <div className="funnel-row" key={item.status}><div><span>{index + 1}</span><strong>{item.status}</strong></div><b>{item.value}</b><i style={{ width: `${metrics.total ? Math.max(7, (item.value / metrics.total) * 100) : 7}%` }}/></div>)}</div></section>
        <aside className="commercial-card conversion-card"><CircleDollarSign size={36}/><span>EFICIÊNCIA COMERCIAL</span><strong>{metrics.conversion}%</strong><h2>Taxa de conversão</h2><p>{metrics.total ? `${metrics.converted} de ${metrics.total} oportunidades foram convertidas.` : 'Cadastre os primeiros contatos para acompanhar a conversão.'}</p><a href="/admin/leads">Abrir CRM completo <ArrowRight size={16}/></a></aside>
      </div>

      <div className="commercial-grid commercial-grid-data">
        <section className="commercial-card distribution-card"><header><div><span>INTERESSE</span><h2>Projetos mais procurados</h2></div></header>{projects.length ? <div className="distribution-list">{projects.map(([label, value]) => <div key={label}><p><span>{label}</span><b>{value}</b></p><i><em style={{ width: `${(value / maxGroupValue) * 100}%` }}/></i></div>)}</div> : <div className="mini-empty">Ainda não há dados de projetos.</div>}</section>
        <section className="commercial-card distribution-card"><header><div><span>INVESTIMENTO</span><h2>Faixas de orçamento</h2></div></header>{budgets.length ? <div className="distribution-list">{budgets.map(([label, value]) => <div key={label}><p><span>{label}</span><b>{value}</b></p><i><em style={{ width: `${(value / maxGroupValue) * 100}%` }}/></i></div>)}</div> : <div className="mini-empty">Ainda não há dados de investimento.</div>}</section>
      </div>

      <div className="commercial-grid commercial-grid-bottom">
        <section className="commercial-card opportunity-card"><header><div><span>PRIORIDADE</span><h2>Oportunidades que exigem atenção</h2></div><a href="/admin/leads">Ver todas <ArrowRight size={16}/></a></header>{priorities.length ? <div className="opportunity-list">{priorities.map((lead) => <article key={lead.id}><div><strong>{lead.name}</strong><span>{lead.company || lead.projectTitle}</span><small>{lead.status} · {lead.id}</small></div><nav><a aria-label="Enviar e-mail" href={`mailto:${lead.email}`}><Mail size={16}/></a><a aria-label="Abrir WhatsApp" href={`https://wa.me/${lead.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"><MessageCircle size={16}/></a></nav></article>)}</div> : <div className="mini-empty">Nenhuma oportunidade de alta prioridade em aberto.</div>}</section>
        <section className="commercial-card recent-card"><header><div><span>ATIVIDADE RECENTE</span><h2>Últimos contatos recebidos</h2></div></header>{recent.length ? <div className="recent-list">{recent.map((lead) => <article key={lead.id}><Clock3 size={17}/><div><strong>{lead.name}</strong><span>{lead.solution}</span><small>{formatDate(lead.createdAt)}</small></div><b>{lead.status}</b></article>)}</div> : <div className="mini-empty">Os novos contatos aparecerão aqui automaticamente.</div>}</section>
      </div>
    </section>
  </main>
}

export default AdminCommercialPage
