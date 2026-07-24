import SiteHeader from './components/navigation'
import AppRouter from './router'
import RouteSeo from './components/seo/RouteSeo'

function App() {
  const isAdmin = window.location.pathname.startsWith('/admin/')
  return (
    <>
      <RouteSeo />
      <a className="skip-link" href="#conteudo-principal">Ir para o conteúdo principal</a>
      {!isAdmin && <SiteHeader />}
      <AppRouter />
    </>
  )
}

export default App
