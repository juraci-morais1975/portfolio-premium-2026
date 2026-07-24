export const leadStatuses = ['Novo', 'Em análise', 'Contatado', 'Proposta enviada', 'Em negociação', 'Convertido', 'Encerrado'] as const
export type LeadStatus = (typeof leadStatuses)[number]
export const leadPriorities = ['Baixa', 'Média', 'Alta'] as const
export type LeadPriority = (typeof leadPriorities)[number]

export type Lead = {
  id: string
  createdAt: string
  updatedAt: string
  name: string
  company: string
  whatsapp: string
  email: string
  project: string
  projectTitle: string
  solution: string
  budget: string
  message: string
  source: string
  status: LeadStatus
  priority: LeadPriority
  notes: string
}

export type NewLeadInput = Omit<Lead, 'id' | 'createdAt' | 'updatedAt' | 'status' | 'priority' | 'notes'>
