import { ArrowLeft, Home } from "lucide-react";
import { useEffect } from "react";

interface NotFoundPageProps {
  title?: string;
  description?: string;
}

export function NotFoundPage({
  title = "Página não encontrada",
  description = "O endereço acessado não existe ou foi movido para outra área do portfólio.",
}: NotFoundPageProps) {
  useEffect(() => {
    document.title = `${title} | Portfólio Premium 2026`;
  }, [title]);

  return (
    <main className="not-found-page" id="conteudo-principal">
      <section className="not-found-card">
        <span className="not-found-code">404</span>
        <h1>{title}</h1>
        <p>{description}</p>

        <div className="not-found-actions">
          <a className="button button-primary" href="/">
            <Home size={18} />
            Página inicial
          </a>

          <a className="button button-secondary" href="/cases">
            <ArrowLeft size={18} />
            Case studies
          </a>
        </div>
      </section>
    </main>
  );
}

export default NotFoundPage;