import BrandBookPage from "../BrandBookPage";
import HomePage from "../pages/Home";
import { CaseStudyPage, CasesPage } from "../pages/Cases";
import NotFoundPage from "../pages/NotFound";
import ContactPage from "../pages/Contact";
import AdminLeadsPage from "../pages/AdminLeads";
import AdminCommercialPage from "../pages/AdminCommercial";
import { ProjectDetailPage } from "../features/project-details";

function normalizePathname(pathname: string): string {
  const normalized = pathname.replace(/\/+$/, "");
  return normalized || "/";
}

function getProjectSlug(pathname: string): string | null {
  const match = pathname.match(/^\/projetos\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function getCaseStudySlug(pathname: string): string | null {
  const match = pathname.match(/^\/cases\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export function AppRouter() {
  const pathname = normalizePathname(window.location.pathname);

  if (pathname === "/") {
    return <HomePage />;
  }

  if (pathname === "/brand-book") {
    return <BrandBookPage />;
  }

  if (pathname === "/contato") {
    return <ContactPage />;
  }

  if (pathname === "/admin/comercial") {
    return <AdminCommercialPage />;
  }

  if (pathname === "/admin/leads") {
    return <AdminLeadsPage />;
  }

  if (pathname === "/cases") {
    return <CasesPage />;
  }

  const projectSlug = getProjectSlug(pathname);

  if (projectSlug) {
    return <ProjectDetailPage slug={projectSlug} />;
  }

  const slug = getCaseStudySlug(pathname);

  if (slug) {
    return <CaseStudyPage slug={slug} />;
  }

  return <NotFoundPage />;
}

export default AppRouter;