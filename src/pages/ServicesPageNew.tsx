import { Link } from "react-router-dom";
import { serviceBuckets, caseStudies, trustMetrics } from "@/data/services-restructured";
import { Layers, Server, Shield, Brain } from "lucide-react";
import { PageHeader, PageCta } from "@/components/common";
import { usePageMeta } from "@/hooks";
import "@/styles/pages/services.css";

const iconMap: Record<string, React.ReactNode> = {
  layers: <Layers aria-hidden="true" />,
  server: <Server aria-hidden="true" />,
  shield: <Shield aria-hidden="true" />,
  brain: <Brain aria-hidden="true" />,
};

export const ServicesPageNew = () => {
  usePageMeta({
    title: "Software, Cloud, Security & AI Consulting Services | Infiniti",
    description:
      "Custom software, AWS/Azure/GCP cloud, SOC 2 security and LLM/AI engineering — delivered as one fractional team. Explore Infiniti Tech Partners' services.",
    canonical: "/services",
    keywords:
      "custom software development services, cloud engineering consulting, AWS migration consulting, DevOps consulting, SOC 2 compliance consulting, HIPAA compliance software, enterprise AI consulting, LLM application development, RAG implementation, application modernization services",
  });

  return (
    <div className="ip-page">
      <PageHeader
        tag="Services"
        title="Enterprise technology services"
        lead="From custom platforms to secure infrastructure—we deliver production-ready systems that help growing companies compete without building a 20-person engineering team."
        actions={
          <>
            <Link to="/contact" className="ip-btn ip-btn--primary">
              Schedule consultation
            </Link>
            <Link to="/case-studies" className="ip-btn ip-btn--ghost">
              View case studies
            </Link>
          </>
        }
      />

      <section className="ip-section ip-section--tight" aria-label="Track record">
        <div className="ip-container">
          <dl className="ip-stats">
            {trustMetrics.map((metric) => (
              <div key={metric.label} className="ip-stat">
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ip-section ip-section--line">
        <div className="ip-container">
          {serviceBuckets.map((service) => (
            <article key={service.slug} className="ip-svc-row" id={service.slug}>
              <div className="ip-svc-row-intro">
                <span className="ip-icon">{iconMap[service.icon]}</span>
                <h2>{service.title}</h2>
                <p className="ip-svc-row-tagline">{service.tagline}</p>
                <p className="ip-svc-row-desc">{service.description}</p>
                <Link to={`/services/${service.slug}`} className="ip-link">
                  Explore {service.title}
                </Link>
              </div>

              <div>
                <div className="ip-svc-lists">
                  <div>
                    <h3>Problems we solve</h3>
                    <ul className="ip-list ip-list--cross">
                      {service.problemsSolved.slice(0, 3).map((problem) => (
                        <li key={problem}>{problem}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>Business outcomes</h3>
                    <ul className="ip-list ip-list--check">
                      {service.businessOutcomes.map((outcome) => (
                        <li key={outcome}>{outcome}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <dl className="ip-stats">
                  {service.metrics.map((metric) => (
                    <div key={metric.label} className="ip-stat">
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ip-section ip-section--mist">
        <div className="ip-container">
          <header className="ip-section-head">
            <h2 className="ip-h2">See our work in action</h2>
            <p>Real projects with measurable results across industries.</p>
          </header>

          <ul className="ip-svc-work">
            {caseStudies.map((study) => (
              <li key={study.slug}>
                <Link to={`/case-studies/${study.slug}`}>
                  <span className="ip-label">{study.industry}</span>
                  <div>
                    <h3>{study.title}</h3>
                    <p>{study.subtitle}</p>
                  </div>
                  <span className="ip-svc-work-metric">
                    <strong>{study.outcomes[0].metric}</strong>
                    {study.outcomes[0].description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCta
        title="Ready to discuss your project?"
        text="Let's talk about your technology challenges and how we can help you build systems that scale with your business."
      />
    </div>
  );
};
