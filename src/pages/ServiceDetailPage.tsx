import { useParams, Link } from "react-router-dom";
import { PageHeader, PageCta } from "@/components/common";
import { services, serviceDetails } from "@/data/data";
import "@/styles/pages/services.css";

export const ServiceDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();

  const service = services.find((s) => s.slug === slug);
  const details = serviceDetails.find((d) => d.slug === slug);

  if (!service || !details) {
    return (
      <div className="ip-page">
        <PageHeader
          back={{ href: "/services", label: "Back to services" }}
          title="Service not found"
          lead="That service page does not exist. Browse all services to find what you need."
        />
      </div>
    );
  }

  return (
    <div className="ip-page">
      <PageHeader
        back={{ href: "/services", label: "Back to services" }}
        tag={service.title}
        title={details.heroTitle}
        lead={
          <>
            {details.heroDescription}
            {details.heroDescription2 && (
              <>
                <br />
                <br />
                {details.heroDescription2}
              </>
            )}
          </>
        }
        meta={service.features.map((feature) => (
          <span key={feature}>{feature}</span>
        ))}
        actions={
          <Link to="/contact" className="ip-btn ip-btn--primary">
            Get started
          </Link>
        }
      />

      <section className="ip-section">
        <div className="ip-container">
          <header className="ip-section-head">
            <h2 className="ip-h2">{details.whyMattersTitle}</h2>
            <p>{details.whyMattersIntro}</p>
          </header>

          <div className="ip-grid ip-grid--3 ip-grid--roomy">
            {details.benefits.map((benefit) => (
              <div key={benefit.title} className="ip-ruled">
                <h3>{benefit.title}</h3>
                <p>{benefit.desc}</p>
              </div>
            ))}
          </div>

          <p className="ip-svc-closing">{details.whyMattersClosing}</p>
        </div>
      </section>

      <section className="ip-section ip-section--mist">
        <div className="ip-container">
          <header className="ip-section-head">
            <h2 className="ip-h2">How we build solutions</h2>
            <p>{details.capabilitiesIntro}</p>
          </header>

          <h3 className="ip-svc-sub">Our capabilities</h3>
          <ul className="ip-list ip-list--check ip-list--rows ip-list--2col">
            {details.capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ip-section">
        <div className="ip-container">
          <header className="ip-section-head ip-section-head--solo">
            <h2 className="ip-h2">Business impact</h2>
          </header>

          <ul className="ip-list ip-list--rows ip-list--2col">
            {details.revenueImpact.map((impact) => (
              <li key={impact}>{impact}</li>
            ))}
          </ul>
          {details.revenueClosing && <p className="ip-svc-closing">{details.revenueClosing}</p>}

          <blockquote className="ip-quote" style={{ marginTop: 48 }}>
            <p>{details.highlightCTA}</p>
          </blockquote>
        </div>
      </section>

      {details.technologies && (
        <section className="ip-section ip-section--tight ip-section--line">
          <div className="ip-container ip-svc-tech" style={{ marginTop: 0 }}>
            <h2 className="ip-svc-sub">Technologies we use</h2>
            <ul className="ip-tags">
              {details.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <PageCta
        title="Ready to get started?"
        text={`Let's discuss how our ${service.title.toLowerCase()} services can help your business.`}
        action="Get in touch"
      />
    </div>
  );
};
