import { useEffect } from 'react'
import { projectDetailMap } from '../../features/project-details/data/projectDetails'

const SITE_URL = 'https://juracimorais.dev'
const DEFAULT_TITLE = 'Juraci Morais | Desenvolvedor Full Stack Freelancer'
const DEFAULT_DESCRIPTION = 'Portfólio profissional de Juraci Morais: aplicações web, sistemas personalizados, lojas virtuais, integrações e soluções digitais desenvolvidas com React e TypeScript.'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.webp`

type SeoData = {
  title: string
  description: string
  image?: string
  noindex?: boolean
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => element?.setAttribute(key, value))
}

function upsertCanonical(url: string) {
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = url
}

function getSeo(pathname: string): SeoData {
  if (pathname === '/') return { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION }
  if (pathname === '/contato') return { title: 'Solicitar orçamento | Juraci Morais', description: 'Solicite uma proposta para site, aplicação web, loja virtual, automação ou sistema personalizado.' }
  if (pathname === '/cases') return { title: 'Estudos de caso | Juraci Morais', description: 'Conheça desafios, decisões técnicas e resultados dos projetos apresentados no portfólio.' }
  if (pathname === '/brand-book') return { title: 'Brand Book | Portfólio Premium 2026', description: 'Identidade visual, fundamentos de marca e sistema de design do Portfólio Premium 2026.' }
  if (pathname.startsWith('/admin/')) return { title: 'Área administrativa | Portfólio Premium', description: 'Área administrativa do portfólio.', noindex: true }

  const projectMatch = pathname.match(/^\/projetos\/([^/]+)$/)
  const caseMatch = pathname.match(/^\/cases\/([^/]+)$/)
  const slug = projectMatch?.[1] || caseMatch?.[1]
  const project = slug ? projectDetailMap.get(decodeURIComponent(slug)) : undefined

  if (project) {
    const prefix = caseMatch ? 'Case Study' : 'Projeto'
    return {
      title: `${prefix}: ${project.title} | Juraci Morais`,
      description: project.summary,
      image: `${SITE_URL}${project.coverImage}`,
    }
  }

  return { title: 'Página não encontrada | Juraci Morais', description: DEFAULT_DESCRIPTION, noindex: true }
}

export function RouteSeo() {
  useEffect(() => {
    const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
    const seo = getSeo(pathname)
    const canonicalUrl = `${SITE_URL}${pathname === '/' ? '/' : pathname}`
    const image = seo.image || DEFAULT_IMAGE

    document.title = seo.title
    upsertCanonical(canonicalUrl)
    upsertMeta('meta[name="description"]', { name: 'description', content: seo.description })
    upsertMeta('meta[name="robots"]', { name: 'robots', content: seo.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large' })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: seo.description })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image })
    upsertMeta('meta[property="og:image:alt"]', { property: 'og:image:alt', content: seo.title })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: seo.description })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image })
  }, [])

  return null
}

export default RouteSeo
