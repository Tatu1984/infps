import { Link } from "react-router-dom";
import { caseStudies, serviceBuckets } from "@/data/services-restructured";
import { Layers, Server, Shield, Brain } from "lucide-react";
import { PageHeader, PageCta } from "@/components/common";
import { usePageMeta } from "@/hooks";
import "@/styles/pages/case-studies.css";

const serviceIcons: Record<string, React.ReactNode> = {
  layers: <Layers aria-hidden="true" />,
  server: <Server aria-hidden="true" />,
  shield: <Shield aria-hidden="true" />,
  brain: <Brain aria-hidden="true" />,
};

export const CaseStudiesPage = () => {
  usePageMeta({
    title: "Case Studies: Enterprise Software & AI Delivery",
    description:
      "See how growth-stage US and UK companies shipped production software, cloud platforms and AI agents with Infiniti Tech Partners. Real outcomes, real metrics.",
    canonical: "/case-studies",
    keywords:
      "enterprise software case studies, cloud migration case study, AI implementation case study, custom software development success stories, SOC 2 compliance case study",
  });

  return (
    <div className="ip-page">
      <PageHeader
        tag="Case studies"
        title="Real projects. Measurable results."
        lead="See how we've helped companies transform their operations, modernize infrastructure, and build systems that scale. Every project delivers measurable business outcomes."
      />

      <section className="ip-section">
        <div className="ip-container">
          <div className="ip-cs-grid">
            {caseStudies.map((study) => (
              <Link
                key={study.slug}
                to={`/case-studies/${study.slug}`}
                className="ip-case ip-cs-card"
              >
                <p className="ip-cs-card-top">
                  <span className="ip-label">{study.industry}</span>
                  <span>{study.timeline}</span>
                </p>
                <h2>{study.title}</h2>
                <p className="ip-case-sub">{study.subtitle}</p>
                <p className="ip-cs-card-client">{study.clientType}</p>
                <p className="ip-cs-card-challenge">{study.challenge.slice(0, 150)}...</p>

                <dl className="ip-cs-outcomes">
                  {study.outcomes.slice(0, 3).map((outcome) => (
                    <div key={outcome.description}>
                      <dt>{outcome.description}</dt>
                      <dd>{outcome.metric}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="ip-tags">
                  {study.technologies.slice(0, 5).map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <span className="ip-link">Read the case study</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ip-section ip-section--mist">
        <div className="ip-container">
          <header className="ip-section-head">
            <h2 className="ip-h2">The services behind this work</h2>
            <p>These case studies showcase our core service offerings.</p>
          </header>

          <div className="ip-grid ip-grid--4">
            {serviceBuckets.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="ip-card ip-cs-service"
              >
                <span className="ip-icon">{serviceIcons[service.icon]}</span>
                <div>
                  <h3>{service.shortTitle}</h3>
                  <p>{service.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Ready to build your success story?"
        text="Let's discuss your project and how we can deliver similar results for your organization."
      />
    </div>
  );
};
