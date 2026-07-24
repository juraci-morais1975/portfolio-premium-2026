import { ArrowRight, CheckCircle2, Layers3 } from "lucide-react";
import { projectDetails } from "../../features/project-details/data/projectDetails";

export function CasesPage() {
  const caseStudies = projectDetails;

  return (
    <main className="cases-page" id="conteudo-principal">
      <section className="cases-hero">
        <a className="cases-back-link" href="/">
          Voltar ao portfólio
        </a>

        <div className="cases-kicker">CASE STUDIES PROFISSIONAIS</div>

        <h1>Projetos apresentados com contexto, processo e decisões técnicas.</h1>

        <p>
          Cada case study documenta o desafio, a estratégia, a arquitetura e a
          evolução de produtos digitais desenvolvidos para uso real.
        </p>
      </section>

      <section className="cases-grid" aria-label="Lista de case studies">
        {caseStudies.map((caseStudy) => (
          <article className="case-card" key={caseStudy.slug}>
            <div className="case-card-top">
              <span className="case-card-icon">
                <Layers3 size={22} />
              </span>
              <span className="case-card-status">
                <i />
                {caseStudy.status}
              </span>
            </div>

            <span className="case-card-category">{caseStudy.category}</span>
            <h2>{caseStudy.title}</h2>
            <p>{caseStudy.summary}</p>

            <div className="case-card-tech">
              {caseStudy.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <ul>
              {caseStudy.features.slice(0, 3).map((service) => (
                <li key={service}>
                  <CheckCircle2 size={15} />
                  {service}
                </li>
              ))}
            </ul>

            <a
              className="case-card-link"
              href={`/cases/${caseStudy.slug}`}
              aria-label={`Abrir case study ${caseStudy.title}`}
            >
              Ver case study
              <ArrowRight size={17} />
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}

export default CasesPage;