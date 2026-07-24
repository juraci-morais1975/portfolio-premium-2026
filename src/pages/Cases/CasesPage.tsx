import { ArrowRight } from "lucide-react";
import { projectDetails } from "../../features/project-details/data/projectDetails";

export function CasesPage() {
  return (
    <main className="cases-page" id="conteudo-principal">
      <section className="cases-hero">
        <a className="cases-back-link" href="/">Voltar ao portfólio</a>
        <div className="cases-kicker">CASE STUDIES PROFISSIONAIS</div>
        <h1>Projetos apresentados com contexto, processo e decisões técnicas.</h1>
        <p>As capas mantêm a direção de arte completa; cada página interna preserva todo o conteúdo técnico em HTML.</p>
      </section>

      <section className="case-art-grid" aria-label="Lista de case studies">
        {projectDetails.map((caseStudy) => (
          <article className="case-art-card" key={caseStudy.slug}>
            <a className="case-art-link" href={`/cases/${caseStudy.slug}`} aria-label={`Abrir case study ${caseStudy.title}`}>
              <img src={caseStudy.coverImage} alt={`Arte completa do case study ${caseStudy.title}`} loading="lazy" decoding="async" />
              <span className="sr-only">{caseStudy.title}. {caseStudy.summary}</span>
            </a>
            <a className="case-art-action" href={`/cases/${caseStudy.slug}`}>Ver Case Study <ArrowRight size={17} /></a>
          </article>
        ))}
      </section>
    </main>
  );
}

export default CasesPage;
