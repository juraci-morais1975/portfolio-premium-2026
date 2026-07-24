import { ArrowLeft } from "lucide-react";
import { useEffect, type PropsWithChildren } from "react";
import type { CaseStudy } from "../types/CaseStudy";
import { applyCaseStudySeo } from "../utils/seo";

interface CaseStudyLayoutProps extends PropsWithChildren {
  caseStudy: CaseStudy;
}

export function CaseStudyLayout({
  caseStudy,
  children,
}: CaseStudyLayoutProps) {
  useEffect(() => {
    applyCaseStudySeo(caseStudy.seo);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [caseStudy]);

  return (
    <main
      className="case-study-page"
      data-case-study={caseStudy.slug}
      id="conteudo-principal"
    >
      <nav className="case-study-nav case-study-context-nav" aria-label="Navegação contextual do case study">
        <a className="cases-back-link" href="/cases">
          <ArrowLeft size={17} />
          Voltar para todos os cases
        </a>
      </nav>

      <article
        className="case-study"
        aria-labelledby={`${caseStudy.slug}-title`}
      >
        {children}
      </article>
    </main>
  );
}

export default CaseStudyLayout;