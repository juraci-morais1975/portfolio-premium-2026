import type { CaseStudy } from "../types/CaseStudy";

export const caseRegistry: CaseStudy[] = [
  {
    slug: "white-label-premium",
    title: "White Label Premium",
    subtitle:
      "Ecossistema comercial e operacional para aplicativos de delivery com identidade própria.",
    summary:
      "Uma plataforma completa criada para apresentar, personalizar, comercializar e operar aplicativos white label para pequenos negócios locais.",
    category: "Plataforma White Label",
    year: 2026,
    status: "in-development",
    featured: true,
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Firebase",
      "Firestore",
      "WhatsApp",
    ],
    services: [
      "Arquitetura de produto",
      "Desenvolvimento Full Stack",
      "UX/UI e Design System",
      "Automação comercial",
      "Integração de pedidos",
    ],
    metrics: [],
    sections: [],
    links: [],
    seo: {
      title: "White Label Premium | Case Study — AdryJu",
      description:
        "Conheça a estratégia, a arquitetura e o processo de desenvolvimento do ecossistema White Label Premium.",
      keywords: [
        "white label",
        "aplicativos de delivery",
        "desenvolvimento full stack",
        "React",
        "TypeScript",
        "portfólio profissional",
      ],
    },
  },
];

export function getAllCaseStudies(): CaseStudy[] {
  return [...caseRegistry];
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return caseRegistry.filter(
    (caseStudy) =>
      caseStudy.featured &&
      caseStudy.status !== "draft" &&
      caseStudy.status !== "archived",
  );
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseRegistry.find((caseStudy) => caseStudy.slug === slug);
}