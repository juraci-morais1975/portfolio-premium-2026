import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, BarChart3, CheckCircle2, Clock3, Download, Mail, MessageCircle, Search, Trash2, UserRoundCheck, UsersRound, X } from 'lucide-react'
import { deleteLead, exportLeadsCsv, leadPriorities, leadStatuses, listLeads, subscribeToLeads, updateLead, type Lead, type LeadPriority, type LeadStatus } from '../../features/leads'
import '../../styles/admin-leads.css'

const statusClass: Record<LeadStatus, string> = {
  'Novo': 'new', 'Em análise': 'analysis', 'Contatado': 'contacted', 'Proposta enviada': 'proposal', 'Em negociação': 'negotiation', 'Convertido': 'converted', 'Encerrado': 'closed',
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(value))
}

export function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(listLeads)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'Todos' | LeadStatus>('Todos')
  const [priority, setPriority] = useState<'Todas' | LeadPriority>('Todas')
  const [selected, setSelected] = useState<Lead | null>(null)

  useEffect(() => {
    document.title = 'CRM Comercial | Juraci Morais'
    const refresh = () => setLeads(listLeads())
    return subscribeToLeads(refresh)
  }, [])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return leads.filter((lead) => {
      const matchText = !term || [lead.id, lead.name, lead.company, lead.email, lead.whatsapp, lead.projectTitle, lead.solution].join(' ').toLowerCase().includes(term)
      return matchText && (status === 'Todos' || lead.status === status) && (priority === 'Todas' || lead.priority === priority)
    })
  }, [leads, priority, query, status])

  const stats = useMemo(() => ({
    total: leads.length,
    new: leads.filter((lead) => lead.status === 'Novo').length,
    active: leads.filter((lead) => ['Em análise','Contatado','Proposta enviada','Em negociação'].includes(lead.status)).length,
    converted: leads.filter((lead) => lead.status === 'Convertido').length,
  }), [leads])

  function patch(id: string, changes: Partial<Pick<Lead, 'status' | 'priority' | 'notes'>>) {
    const updated = updateLead(id, changes)
    setLeads(listLeads())
    if (selected?.id === id && updated) setSelected(updated)
  }

  function remove(lead: Lead) {
    if (!window.confirm(`Excluir definitivamente o lead ${lead.id}?`)) return
    deleteLead(lead.id)
    setSelected(null)
    setLeads(listLeads())
  }

  return <main className="crm-page" id="conteudo-principal" tabIndex={-1}>
    <header className="crm-topbar">
      <a href="/" className="crm-brand"><span>JM</span><div><strong>CRM Comercial</strong><small>Portfólio Premium · v4.3</small></div></a>
      <div className="crm-top-actions"><a href="/admin/comercial"><BarChart3 size={17}/> Painel Comercial</a><a href="/contato"><ArrowLeft size={17}/> Ver formulário</a><button onClick={() => exportLeadsCsv(filtered)} disabled={!filtered.length}><Download size={17}/> Exportar CSV</button></div>
    </header>

    <section className="crm-shell">
      <div className="crm-heading"><div><span>ETAPA 4.3 · GESTÃO DE OPORTUNIDADES</span><h1>Captação de Leads e CRM Comercial</h1><p>Acompanhe solicitações, prioridades e evolução de cada oportunidade recebida pelo portfólio.</p></div><div className="crm-live"><i/> Dados armazenados neste navegador</div></div>

      <div className="crm-stats">
        <article><UsersRound/><span>Total de leads</span><strong>{stats.total}</strong></article>
        <article><Clock3/><span>Novos contatos</span><strong>{stats.new}</strong></article>
        <article><BarChart3/><span>Em andamento</span><strong>{stats.active}</strong></article>
        <article><UserRoundCheck/><span>Convertidos</span><strong>{stats.converted}</strong></article>
      </div>

      <section className="crm-panel">
        <div className="crm-toolbar">
          <label className="crm-search"><Search size={18}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar nome, empresa, protocolo ou projeto"/></label>
          <select value={status} onChange={(e) => setStatus(e.target.value as typeof status)}><option>Todos</option>{leadStatuses.map((item) => <option key={item}>{item}</option>)}</select>
          <select value={priority} onChange={(e) => setPriority(e.target.value as typeof priority)}><option>Todas</option>{leadPriorities.map((item) => <option key={item}>{item}</option>)}</select>
        </div>

        {filtered.length ? <div className="crm-table-wrap"><table><thead><tr><th>Lead</th><th>Interesse</th><th>Origem</th><th>Prioridade</th><th>Status</th><th>Recebido</th></tr></thead><tbody>{filtered.map((lead) => <tr key={lead.id} onClick={() => setSelected(lead)}><td><strong>{lead.name}</strong><span>{lead.company || lead.email}</span><small>{lead.id}</small></td><td><strong>{lead.solution}</strong><span>{lead.projectTitle}</span></td><td><span>{lead.source}</span></td><td><b className={`priority-${lead.priority.toLowerCase().replace('é','e')}`}>{lead.priority}</b></td><td><b className={`crm-status ${statusClass[lead.status]}`}>{lead.status}</b></td><td><span>{formatDate(lead.createdAt)}</span></td></tr>)}</tbody></table></div> : <div className="crm-empty"><UsersRound size={40}/><h2>Nenhum lead encontrado</h2><p>{leads.length ? 'Ajuste os filtros para visualizar outras oportunidades.' : 'As solicitações validadas no formulário aparecerão automaticamente aqui.'}</p><a href="/contato">Abrir formulário de contato</a></div>}
      </section>
    </section>

    {selected && <div className="lead-drawer-backdrop" onMouseDown={() => setSelected(null)}><aside className="lead-drawer" onMouseDown={(e) => e.stopPropagation()}>
      <header><div><small>{selected.id}</small><h2>{selected.name}</h2><p>{selected.company || 'Contato individual'}</p></div><button onClick={() => setSelected(null)} aria-label="Fechar"><X/></button></header>
      <div className="lead-drawer-actions"><a href={`mailto:${selected.email}`}><Mail size={17}/> E-mail</a><a href={`https://wa.me/${selected.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(`Olá, ${selected.name}! Recebemos sua solicitação ${selected.id} pelo portfólio.`)}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a></div>
      <div className="lead-controls"><label>Status<select value={selected.status} onChange={(e) => patch(selected.id, { status: e.target.value as LeadStatus })}>{leadStatuses.map((item) => <option key={item}>{item}</option>)}</select></label><label>Prioridade<select value={selected.priority} onChange={(e) => patch(selected.id, { priority: e.target.value as LeadPriority })}>{leadPriorities.map((item) => <option key={item}>{item}</option>)}</select></label></div>
      <dl><div><dt>E-mail</dt><dd>{selected.email}</dd></div><div><dt>WhatsApp</dt><dd>{selected.whatsapp}</dd></div><div><dt>Solução</dt><dd>{selected.solution}</dd></div><div><dt>Projeto de referência</dt><dd>{selected.projectTitle}</dd></div><div><dt>Investimento</dt><dd>{selected.budget || 'A definir'}</dd></div><div><dt>Origem</dt><dd>{selected.source}</dd></div></dl>
      <section><h3>Necessidade informada</h3><p>{selected.message}</p></section>
      <label className="lead-notes">Observações internas<textarea value={selected.notes} onChange={(e) => setSelected({ ...selected, notes: e.target.value })} onBlur={() => patch(selected.id, { notes: selected.notes })} rows={5} placeholder="Próximos passos, contexto da conversa ou detalhes da proposta..."/></label>
      <footer><span><CheckCircle2 size={16}/> Atualizado em {formatDate(selected.updatedAt)}</span><button onClick={() => remove(selected)}><Trash2 size={16}/> Excluir lead</button></footer>
    </aside></div>}
  </main>
}

export default AdminLeadsPage
