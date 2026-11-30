import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader, PageCta } from "@/components/common";
import { usePageMeta } from "@/hooks";
import { getPublishedInsights, type Insight } from "@/data/insights";
import "@/styles/pages/insights.css";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const ALL = "All";

const PostMeta = ({ insight }: { insight: Insight }) => (
  <p className="ip-ins-meta">
    <span className="ip-label">{insight.category}</span>
    <time dateTime={insight.publishedAt}>{formatDate(insight.publishedAt)}</time>
    <span>{insight.readMinutes} min read</span>
  </p>
);

export const InsightsPage = () => {
  usePageMeta({
    title: "News Letter | Infiniti Tech Partners",
    description:
      "The Infiniti Tech Partners newsletter — engineering-led writing on software, cloud, security and AI for growth-stage US and UK leaders. New editions added regularly.",
    canonical: "/insights",
    keywords:
      "Infiniti Tech Partners newsletter, engineering newsletter, technology consulting newsletter, software cloud security AI newsletter, CTO newsletter",
  });

  const [category, setCategory] = useState<string>(ALL);

  const published = getPublishedInsights();
  const categories = [ALL, ...Array.from(new Set(published.map((i) => i.category))).sort()];
  const visible = category === ALL ? published : published.filter((i) => i.category === category);
  const [lead, ...rest] = visible;

  return (
    <div className="ip-page">
      <PageHeader
        tag="News Letter"
        title="The Infiniti Tech News Letter"
        lead="Engineering-led writing on software, cloud, security and AI for growth-stage US and UK leaders. New editions added regularly — read the latest below."
      />

      <section className="ip-section ip-section--tight">
        <div className="ip-container">
          <div className="ip-ins-filter" role="group" aria-label="Filter editions by topic">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                className={`ip-ins-filter-btn ${category === name ? "is-active" : ""}`}
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
              >
                {name}
                <span>
                  {name === ALL
                    ? published.length
                    : published.filter((i) => i.category === name).length}
                </span>
              </button>
            ))}
          </div>

          {lead && (
            <Link to={`/insights/${lead.slug}`} className="ip-ins-lead">
              <span className="ip-shot ip-ins-lead-image">
                <img src={lead.image} alt="" width={1200} height={630} />
              </span>
              <span className="ip-ins-lead-copy">
                <PostMeta insight={lead} />
                <h2>{lead.title}</h2>
                <span className="ip-ins-lead-desc">{lead.description}</span>
                <span className="ip-link">Read the latest edition</span>
              </span>
            </Link>
          )}

          <div className="ip-ins-grid">
            {rest.map((insight) => (
              <Link key={insight.slug} to={`/insights/${insight.slug}`} className="ip-ins-post">
                <span className="ip-ins-post-image">
                  <img
                    src={insight.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={630}
                  />
                </span>
                <PostMeta insight={insight} />
                <h2>{insight.title}</h2>
                <span className="ip-ins-post-desc">{insight.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Working on something we should write about?"
        text="If your team is wrestling with a problem we have seen before, we usually have notes."
        action="Start a conversation"
      />
    </div>
  );
};
