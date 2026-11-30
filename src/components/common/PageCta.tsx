import { ReactNode } from "react";
import { Link } from "react-router-dom";

interface PageCtaProps {
  title: string;
  text?: string;
  /** Label of the main button. It should say what happens next. */
  action?: string;
  href?: string;
  /** Extra links or buttons shown after the main one. */
  children?: ReactNode;
}

/** Closing panel for inner pages: one heading, one sentence, one action. */
export const PageCta = ({
  title,
  text,
  action = "Schedule consultation",
  href = "/contact",
  children,
}: PageCtaProps) => (
  <section className="ip-section ip-section--tight">
    <div className="ip-container">
      <div className="ip-band">
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        <div className="ip-band-actions">
          {href.startsWith("http") || href.startsWith("mailto:") ? (
            <a href={href} className="ip-btn ip-btn--primary">
              {action}
            </a>
          ) : (
            <Link to={href} className="ip-btn ip-btn--primary">
              {action}
            </Link>
          )}
          {children}
        </div>
      </div>
    </div>
  </section>
);
