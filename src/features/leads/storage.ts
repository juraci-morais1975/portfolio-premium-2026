import type { Lead, LeadPriority, LeadStatus, NewLeadInput } from './types'

const STORAGE_KEY = 'jm-portfolio-commercial-leads-v1'
const EVENT_NAME = 'jm-leads-updated'

function canUseStorage() {
  return typeof window !== 'undefined' && Boolean(window.localStorage)
}

function readRaw(): Lead[] {
  if (!canUseStorage()) return []
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function write(leads: Lead[]) {
  if (!canUseStorage()) return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads))
  window.dispatchEvent(new CustomEvent(EVENT_NAME))
}

function createProtocol() {
  const date = new Date()
  const stamp = [date.getFullYear().toString().slice(-2), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('')
  const suffix = Math.random().toString(36).slice(2, 7).toUpperCase()
  return `JM-${stamp}-${suffix}`
}

export function listLeads(): Lead[] {
  return readRaw().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function createLead(input: NewLeadInput): Lead {
  const now = new Date().toISOString()
  const lead: Lead = {
    ...input,
    id: createProtocol(),
    createdAt: now,
    updatedAt: now,
    status: 'Novo',
    priority: input.budget === 'Acima de R$ 6.000' ? 'Alta' : 'Média',
    notes: '',
  }
  write([lead, ...readRaw()])
  return lead
}

export function updateLead(id: string, changes: Partial<Pick<Lead, 'status' | 'priority' | 'notes'>>): Lead | null {
  let updated: Lead | null = null
  const next = readRaw().map((lead) => {
    if (lead.id !== id) return lead
    updated = { ...lead, ...changes, updatedAt: new Date().toISOString() }
    return updated
  })
  write(next)
  return updated
}

export function deleteLead(id: string) {
  write(readRaw().filter((lead) => lead.id !== id))
}

export function exportLeadsCsv(leads: Lead[]) {
  const headers = ['Protocolo','Criado em','Nome','Empresa','WhatsApp','E-mail','Projeto','Solução','Investimento','Origem','Status','Prioridade','Mensagem','Observações']
  const rows = leads.map((lead) => [lead.id, lead.createdAt, lead.name, lead.company, lead.whatsapp, lead.email, lead.projectTitle, lead.solution, lead.budget, lead.source, lead.status, lead.priority, lead.message, lead.notes])
  const escape = (value: string) => `"${String(value ?? '').replace(/"/g, '""')}"`
  const csv = [headers, ...rows].map((row) => row.map(escape).join(';')).join('\n')
  const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `leads-portfolio-${new Date().toISOString().slice(0, 10)}.csv`
  anchor.click()
  URL.revokeObjectURL(url)
}

export function subscribeToLeads(callback: () => void) {
  window.addEventListener(EVENT_NAME, callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener(EVENT_NAME, callback)
    window.removeEventListener('storage', callback)
  }
}

export type { Lead, LeadPriority, LeadStatus, NewLeadInput }
