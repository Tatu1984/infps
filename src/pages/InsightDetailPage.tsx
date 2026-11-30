import { useEffect, type ReactNode } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { PageHeader, PageCta } from "@/components/common";
import { usePageMeta, useBreadcrumb } from "@/hooks";
import { getInsight, getRelatedInsights } from "@/data/insights";
import { getInsightFaqs } from "@/data/insight-faqs";
import "@/styles/pages/insights.css";

const SCHEMA_NODE_ID = "insight-jsonld";

/**
 * Renders a body string with inline internal links written in a minimal
 * markdown syntax: `[anchor text](/insights/other-slug)`. Internal paths (those
 * starting with "/") become react-router <Link>s so cross-article navigation
 * stays client-side; anything else is left as plain text. This is what powers
 * contextual internal linking (topic clusters) without a heavy rich-text model.
 */
const LINK_RE = /\[([^\]]+)\]\((\/[^)]+)\)/g;

const renderRichText = (text: string): ReactNode[] => {
  const nodes: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  LINK_RE.lastIndex = 0;
  while ((m = LINK_RE.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    nodes.push(
      <Link key={`${m.index}-${m[2]}`} to={m[2]} className="ip-ins-inline-link">
        {m[1]}
      </Link>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
};

/** Strips inline-link markdown to plain text (for schema word count etc.). */
const stripLinks = (text: string): string =>
  text.replace(LINK_RE, "$1");

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export const InsightDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const insight = slug ? getInsight(slug) : undefined;

  usePageMeta(
    insight
      ? {
          title: `${insight.title} | Infiniti Tech Partners`,
          description: insight.description,
          canonical: `/insights/${insight.slug}`,
          keywords: insight.keywords,
        }
      : {
          title: "Insight not found | Infiniti Tech Partners",
          description: "We couldn't find that article.",
          canonical: "/insights",
        }
  );

  useBreadcrumb(
    insight
      ? [
          { name: "Home", href: "/" },
          { name: "News Letter", href: "/insights" },
          { name: insight.title, href: `/insights/${insight.slug}` },
        ]
      : []
  );

  useEffect(() => {
    if (!insight) return;
    const url = `https://www.infinititechpartners.com/insights/${insight.slug}`;
    const articleBody = stripLinks(
      insight.sections
        .map((s) => (Array.isArray(s.body) ? s.body.join(" ") : s.body))
        .join("\n\n")
    );

    const blogPosting = {
      "@type": "BlogPosting",
      "headline": insight.title,
      "description": insight.description,
      "datePublished": insight.publishedAt,
      "dateModified": insight.publishedAt,
      "author": { "@type": "Organization", "name": insight.author },
      "publisher": { "@id": "https://www.infinititechpartners.com/#organization" },
      "mainEntityOfPage": { "@type": "WebPage", "@id": url },
      "articleSection": insight.category,
      "wordCount": articleBody.split(/\s+/).length,
      "keywords": insight.keywords,
    };

    // FAQPage maps Q→A pairs onto the prompts users actually type, which is what
    // makes a post extractable by answer engines (ChatGPT, Perplexity, AI
    // Overviews). Only emit it when the post has authored FAQs.
    const faqs = getInsightFaqs(insight.slug);
    const graph: object[] = [blogPosting];
    if (faqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        "mainEntity": faqs.map((entry) => ({
          "@type": "Question",
          "name": entry.question,
          "acceptedAnswer": { "@type": "Answer", "text": entry.answer },
        })),
      });
    }

    const node = document.createElement("script");
    node.type = "application/ld+json";
    node.id = SCHEMA_NODE_ID;
    node.text = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graph,
    });
    document.head.appendChild(node);
    return () => {
      document.getElementById(SCHEMA_NODE_ID)?.remove();
    };
  }, [insight]);

  if (!insight) {
    return <Navigate to="/insights" replace />;
  }

  const otherInsights = getRelatedInsights(insight.slug, 3);
  const faqs = getInsightFaqs(insight.slug);

  return (
    <div className="ip-page">
      <PageHeader
        back={{ href: "/insights", label: "All editions" }}
        tag={insight.category}
        title={insight.title}
        lead={insight.description}
        meta={
          <>
            <time dateTime={insight.publishedAt}>{formatDate(insight.publishedAt)}</time>
            <span>{insight.readMinutes} min read</span>
            <span>By {insight.author}</span>
          </>
        }
      />

      <section className="ip-section ip-section--tight">
        <div className="ip-container ip-ins-article">
          <div className="ip-shot ip-ins-hero-image">
            <img src={insight.image} alt={insight.title} width={1200} height={630} />
          </div>

          <article className="ip-prose ip-ins-body">
            {insight.sections.map((section, i) => (
              <section key={i}>
                {section.heading && <h2>{section.heading}</h2>}
                {Array.isArray(section.body) ? (
                  <ul>
                    {section.body.map((item, j) => (
                      <li key={j}>{renderRichText(item)}</li>
                    ))}
                  </ul>
                ) : (
                  <p className={i === 0 && !section.heading ? "ip-ins-intro" : undefined}>
                    {renderRichText(section.body)}
                  </p>
                )}
              </section>
            ))}
          </article>

          {faqs.length > 0 && (
            <div className="ip-ins-block">
              <h2 className="ip-h3">Frequently asked questions</h2>
              <div className="ip-faq ip-ins-faq">
                {faqs.map((faq, i) => (
                  <details key={i} open={i === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {otherInsights.length > 0 && (
        <section className="ip-section ip-section--tight ip-section--mist">
          <div className="ip-container">
            <h2 className="ip-h3">Related reading</h2>
            <div className="ip-grid ip-grid--3 ip-grid--roomy ip-ins-related">
              {otherInsights.map((other) => (
                <Link key={other.slug} to={`/insights/${other.slug}`} className="ip-ruled ip-ins-related-item">
                  <span className="ip-label">{other.category}</span>
                  <h3>{other.title}</h3>
                  <p>{other.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <PageCta
        title="Have a related problem you're working on?"
        text="Talk to a senior engineer — usually within one business day."
        action="Start a conversation"
      />
    </div>
  );
};
