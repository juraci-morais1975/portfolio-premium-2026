import { Award, BadgeCheck, Code2, Layers3, ShieldCheck, Sparkles } from 'lucide-react'
import { certifications } from '../data/certifications'
import type { CertificationId } from '../types/Certification'

const icons = { award: Award, verified: BadgeCheck, code: Code2, layers: Layers3, shield: ShieldCheck, sparkle: Sparkles }

export function CertificationSection({ ids }: { ids: CertificationId[] }) {
  return <section className="certification-section" aria-labelledby="certification-title">
    <header><span>RECONHECIMENTOS</span><h2 id="certification-title">Certificações e selos profissionais</h2><p>Registros institucionais aplicados conforme a natureza, autoria e escopo técnico deste projeto.</p></header>
    <div className="certification-grid">{ids.map((id) => { const item = certifications[id]; const Icon = icons[item.icon]; return <article className={`certification-card${item.institutional ? ' is-institutional' : ''}`} key={id}><div className="certification-seal"><Icon size={25}/><i /></div><div><small>{item.institutional ? 'CERTIFICAÇÃO INSTITUCIONAL' : 'SELO PROFISSIONAL'}</small><h3>{item.title}</h3><p>{item.description}</p></div></article> })}</div>
  </section>
}
