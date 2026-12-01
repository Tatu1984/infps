import { useParams, Link, Navigate } from "react-router-dom";
import { caseStudies, serviceBuckets } from "@/data/services-restructured";
import { PageHeader, PageCta } from "@/components/common";
import { usePageMeta } from "@/hooks";
import { ArrowRight } from "lucide-react";
import "@/styles/pages/case-studies.css";

export const CaseStudyDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = caseStudies.find((s) => s.slug === slug);

  usePageMeta(
    study
      ? {
          title: `${study.title} | Case Study | Infiniti Tech Partners`,
          description: study.subtitle,
          canonical: `/case-studies/${study.slug}`,
        }
      : {
          title: "Case study not found | Infiniti Tech Partners",
          description: "We couldn't find that case study.",
          canonical: "/case-studies",
        }
  );

  if (!study) {
    return <Navigate to="/case-studies" replace />;
  }

  const relatedServices = serviceBuckets.filter((s) =>
    study.relatedServices.includes(s.slug)
  );

  return (
    <div className="ip-page">
      <PageHeader
        back={{ href: "/case-studies", label: "All case studies" }}
        tag={study.industry}
        title={study.title}
        lead={study.subtitle}
        meta={
          <>
            <span>
              Timeline <strong>{study.timeline}</strong>
            </span>
            <span>
              Client type <strong>{study.clientType}</strong>
            </span>
          </>
        }
      />

      <section className="ip-section ip-section--tight" aria-label="Outcomes">
        <div className="ip-container">
          <dl className="ip-stats ip-cs-stats">
            {study.outcomes.map((outcome) => (
              <div key={outcome.description} className="ip-stat">
                <dt>{outcome.description}</dt>
                <dd>{outcome.metric}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ip-section ip-section--line">
        <div className="ip-container ip-split">
          <div className="ip-cs-body">
            <section>
              <h2>The challenge</h2>
              <p>{study.challenge}</p>
            </section>

            <section>
              <h2>Our solution</h2>
              <p>{study.solution}</p>
            </section>

            <section>
              <h2>Results and impact</h2>
              <dl className="ip-cs-results">
                {study.outcomes.map((outcome) => (
                  <div key={outcome.description}>
                    <dt>{outcome.metric}</dt>
                    <dd>{outcome.description}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {study.testimonial && (
              <section>
                <blockquote className="ip-quote">
                  <p>"{study.testimonial.quote}"</p>
                  <footer>
                    <strong>{study.testimonial.author}</strong>
                    {study.testimonial.role}
                  </footer>
                </blockquote>
              </section>
            )}
          </div>

          <aside className="ip-split-aside ip-cs-aside">
            <div className="ip-card">
              <h2>Technologies used</h2>
              <ul className="ip-tags">
                {study.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>

            <div className="ip-card">
              <h2>Related services</h2>
              <ul className="ip-cs-aside-links">
                {relatedServices.map((service) => (
                  <li key={service.slug}>
                    <Link to={`/services/${service.slug}`}>
                      {service.title}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ip-card ip-card--tint ip-cs-aside-cta">
              <h2>Start your project</h2>
              <p>Ready to achieve similar results?</p>
              <Link to="/contact" className="ip-btn ip-btn--primary">
                Schedule consultation
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="ip-section ip-section--mist">
        <div className="ip-container">
          <header className="ip-section-head ip-section-head--solo">
            <h2 className="ip-h2">More case studies</h2>
          </header>

          <ul className="ip-cs-more">
            {caseStudies
              .filter((s) => s.slug !== study.slug)
              .map((otherStudy) => (
                <li key={otherStudy.slug}>
                  <Link to={`/case-studies/${otherStudy.slug}`}>
                    <span className="ip-label">{otherStudy.industry}</span>
                    <h3>{otherStudy.title}</h3>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <PageCta
        title="Want results like these?"
        text="Tell us about your project and we will show you how we would approach it."
      />
    </div>
  );
};
