import { ReactNode, useEffect, useRef, useState } from "react";
import { PageHeader } from "./PageHeader";
import "@/styles/pages/legal.css";

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  /** One sentence saying what the document covers. */
  summary: string;
  /** The document body: a series of <section> blocks, each starting with an <h2>. */
  children: ReactNode;
}

interface TocEntry {
  id: string;
  text: string;
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Reading layout for policies: contents list on the left, the document on the right. */
export const LegalLayout = ({ title, lastUpdated, summary, children }: LegalLayoutProps) => {
  const bodyRef = useRef<HTMLElement>(null);
  const [toc, setToc] = useState<TocEntry[]>([]);

  // The contents list is built from the document's own headings so the two
  // can never drift apart.
  useEffect(() => {
    const headings = bodyRef.current?.querySelectorAll("h2") ?? [];
    const entries: TocEntry[] = [];
    headings.forEach((heading) => {
      const text = heading.textContent ?? "";
      const id = slugify(text);
      heading.id = id;
      entries.push({ id, text });
    });
    setToc(entries);
  }, [children]);

  return (
    <div className="ip-page">
      <PageHeader
        tag="Legal"
        title={title}
        lead={summary}
        meta={
          <span>
            Last updated <strong>{lastUpdated}</strong>
          </span>
        }
      />

      <section className="ip-section ip-section--tight">
        <div className="ip-container ip-legal">
          {toc.length > 0 && (
            <nav className="ip-legal-toc" aria-label="On this page">
              <h2>On this page</h2>
              <ol>
                {toc.map((entry) => (
                  <li key={entry.id}>
                    <a href={`#${entry.id}`}>{entry.text.replace(/^\d+\.\s*/, "")}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <article ref={bodyRef} className="ip-prose ip-legal-body">
            {children}
          </article>
        </div>
      </section>
    </div>
  );
};
