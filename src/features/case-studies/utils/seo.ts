import type { CaseStudySeo } from "../types/CaseStudy";

function ensureMetaTag(
  selector: string,
  attributes: Record<string, string>,
): HTMLMetaElement {
  const existing = document.head.querySelector<HTMLMetaElement>(selector);

  if (existing) {
    Object.entries(attributes).forEach(([key, value]) => {
      existing.setAttribute(key, value);
    });
    return existing;
  }

  const element = document.createElement("meta");

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });

  document.head.appendChild(element);
  return element;
}

function ensureCanonicalLink(href: string): void {
  const existing =
    document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (existing) {
    existing.href = href;
    return;
  }

  const link = document.createElement("link");
  link.rel = "canonical";
  link.href = href;
  document.head.appendChild(link);
}

export function applyCaseStudySeo(seo: CaseStudySeo): void {
  if (typeof document === "undefined") {
    return;
  }

  document.title = seo.title;

  ensureMetaTag('meta[name="description"]', {
    name: "description",
    content: seo.description,
  });

  ensureMetaTag('meta[property="og:title"]', {
    property: "og:title",
    content: seo.title,
  });

  ensureMetaTag('meta[property="og:description"]', {
    property: "og:description",
    content: seo.description,
  });

  ensureMetaTag('meta[property="og:type"]', {
    property: "og:type",
    content: "article",
  });

  ensureMetaTag('meta[name="twitter:card"]', {
    name: "twitter:card",
    content: seo.image ? "summary_large_image" : "summary",
  });

  if (seo.image) {
    ensureMetaTag('meta[property="og:image"]', {
      property: "og:image",
      content: seo.image,
    });
  }

  if (seo.keywords?.length) {
    ensureMetaTag('meta[name="keywords"]', {
      name: "keywords",
      content: seo.keywords.join(", "),
    });
  }

  if (seo.canonical) {
    ensureCanonicalLink(seo.canonical);
  }
}