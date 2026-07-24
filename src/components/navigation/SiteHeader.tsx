import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const navigation = [
  { label: 'Sobre', href: '/#sobre', section: 'sobre' },
  { label: 'Especialidades', href: '/#servicos', section: 'servicos' },
  { label: 'Projetos', href: '/#projetos', section: 'projetos' },
  { label: 'Case Studies', href: '/cases', path: '/cases' },
  { label: 'Brand Book', href: '/brand-book', path: '/brand-book' },
  { label: 'Contato', href: '/contato', path: '/contato' },
]

function normalizePath(pathname: string) {
  const normalized = pathname.replace(/\/+$/, '')
  return normalized || '/'
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [locationKey, setLocationKey] = useState(() => `${window.location.pathname}${window.location.hash}`)

  useEffect(() => {
    const closeMenu = () => {
      setMenuOpen(false)
      setLocationKey(`${window.location.pathname}${window.location.hash}`)
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('hashchange', closeMenu)
    window.addEventListener('popstate', closeMenu)
    window.addEventListener('keydown', handleEscape)
    return () => {
      window.removeEventListener('hashchange', closeMenu)
      window.removeEventListener('popstate', closeMenu)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const pathname = normalizePath(window.location.pathname)
  const hash = window.location.hash.replace('#', '')

  const isActive = (item: (typeof navigation)[number]) => {
    if (item.path) return pathname === item.path || pathname.startsWith(`${item.path}/`)
    return pathname === '/' && hash === item.section
  }

  return (
    <div className="site-header-frame" data-location={locationKey}>
      <header className="home-header site-header glass-card">
        <a className="home-brand" href="/#inicio" aria-label="Ir para a página inicial">
          <span>JM</span>
          <div><strong>Juraci Morais</strong><small>Full Stack Developer</small></div>
        </a>

        <nav
          id="navegacao-principal"
          aria-label="Navegação principal"
          className={menuOpen ? 'home-nav home-nav-open' : 'home-nav'}
        >
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={isActive(item) ? 'nav-link-active' : undefined}
              aria-current={isActive(item) ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a className="nav-contact" href="/contato" onClick={() => setMenuOpen(false)}>Solicitar orçamento</a>
        </nav>

        <button
          className="menu-button"
          onClick={() => setMenuOpen((current) => !current)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="navegacao-principal"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>
    </div>
  )
}

export default SiteHeader
