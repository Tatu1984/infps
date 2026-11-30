import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  title: ReactNode;
  /** Short label above the title, e.g. the section or category name. */
  tag?: ReactNode;
  lead?: ReactNode;
  /** Link back to the parent listing, shown above the tag. */
  back?: { href: string; label: string };
  /** Buttons or links shown under the lead. */
  actions?: ReactNode;
  /** Small facts shown under the lead (dates, timeline, client type). */
  meta?: ReactNode;
  /** Optional right-hand column: a screenshot, a stat block, a form. */
  aside?: ReactNode;
}

export const PageHeader = ({ title, tag, lead, back, actions, meta, aside }: PageHeaderProps) => (
  <section className="page-hero ip-page-hero">
    <div className={`ip-container ${aside ? "ip-page-hero-split" : ""}`}>
      <div className="ip-page-hero-copy">
        {back && (
          <Link to={back.href} className="ip-back">
            <ArrowLeft size={16} aria-hidden="true" />
            {back.label}
          </Link>
        )}
        {tag && <p className="ip-page-tag">{tag}</p>}
        <h1 className="ip-page-title">{title}</h1>
        {lead && <p className="ip-page-lead">{lead}</p>}
        {meta && <div className="ip-page-meta">{meta}</div>}
        {actions && <div className="ip-page-actions">{actions}</div>}
      </div>
      {aside && <div className="ip-page-hero-aside">{aside}</div>}
    </div>
  </section>
);
