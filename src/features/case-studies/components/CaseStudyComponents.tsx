import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Quote,
} from "lucide-react";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <header className={`cs-section-heading cs-section-heading--${align}`}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </header>
  );
}

interface MetricCardProps {
  value: string;
  label: string;
  detail?: string;
}

export function MetricCard({ value, label, detail }: MetricCardProps) {
  return (
    <article className="cs-metric-card">
      <strong>{value}</strong>
      <span>{label}</span>
      {detail ? <small>{detail}</small> : null}
    </article>
  );
}

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  items?: string[];
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  items = [],
}: FeatureCardProps) {
  return (
    <article className="cs-feature-card">
      <span className="cs-feature-card__icon">
        <Icon size={22} />
      </span>

      <h3>{title}</h3>
      <p>{description}</p>

      {items.length > 0 ? (
        <ul>
          {items.map((item) => (
            <li key={item}>
              <CheckCircle2 size={15} />
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

interface TimelineItemProps {
  number: string;
  title: string;
  description: string;
  label: string;
}

export function TimelineItem({
  number,
  title,
  description,
  label,
}: TimelineItemProps) {
  return (
    <article className="cs-timeline-item">
      <div className="cs-timeline-item__number">{number}</div>
      <div>
        <span>{label}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

interface QuoteCardProps {
  children: ReactNode;
  author: string;
  role: string;
}

export function QuoteCard({ children, author, role }: QuoteCardProps) {
  return (
    <blockquote className="cs-quote-card">
      <Quote size={34} />
      <p>{children}</p>
      <footer>
        <strong>{author}</strong>
        <span>{role}</span>
      </footer>
    </blockquote>
  );
}

interface CaseStudyCtaProps {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CaseStudyCta({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CaseStudyCtaProps) {
  return (
    <section className="cs-final-cta">
      <div>
        <span>PRÓXIMO PROJETO</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <div className="cs-final-cta__actions">
        <a className="cs-button cs-button--primary" href={primaryHref}>
          {primaryLabel}
          <ArrowRight size={18} />
        </a>

        {secondaryLabel && secondaryHref ? (
          <a
            className="cs-button cs-button--secondary"
            href={secondaryHref}
            target={secondaryHref.startsWith("http") ? "_blank" : undefined}
            rel={secondaryHref.startsWith("http") ? "noreferrer" : undefined}
          >
            {secondaryLabel}
            <ExternalLink size={17} />
          </a>
        ) : null}
      </div>
    </section>
  );
}