import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { serviceBuckets, caseStudies } from "@/data/services-restructured";
import { PageHeader, PageCta } from "@/components/common";
import { usePageMeta, useBreadcrumb } from "@/hooks";
import { ArrowUpRight, Layers, Server, Shield, Brain } from "lucide-react";
import "@/styles/pages/services.css";

const iconMap: Record<string, React.ReactNode> = {
  layers: <Layers aria-hidden="true" />,
  server: <Server aria-hidden="true" />,
  shield: <Shield aria-hidden="true" />,
  brain: <Brain aria-hidden="true" />,
};

const SERVICE_KEYWORDS: Record<string, string> = {
  "enterprise-platforms":
    "custom enterprise software development, application modernization services, SaaS development for growth-stage startups, web application development B2B SaaS, product engineering services for scaleups",
  "infrastructure-cloud":
    "cloud engineering consulting services, AWS migration consulting, multi-cloud DevOps consulting, Kubernetes platform engineering, site reliability engineering as a service, cloud cost optimization consulting",
  "security-compliance":
    "SOC 2 compliance consulting services, HIPAA compliance software development, ISO 27001 readiness consulting, penetration testing services for fintech, cloud security posture management",
  "ai-automation":
    "enterprise AI consulting services, LLM application development, RAG implementation consulting, AI agent development for enterprise workflows, intelligent process automation, generative AI integration",
};

const SCHEMA_NODE_ID = "service-jsonld";

export const ServiceBucketDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = serviceBuckets.find((s) => s.slug === slug);

  usePageMeta({
    title: service
      ? `${service.title} | Infiniti Tech Partners`
      : "Services | Infiniti Tech Partners",
    description: service
      ? service.description.length <= 155
        ? service.description
        : service.description.slice(0, 152).replace(/\s+\S*$/, "") + "..."
      : "Enterprise technology consulting services for growth-stage US and UK companies.",
    canonical: service ? `/services/${service.slug}` : "/services",
    keywords: service ? SERVICE_KEYWORDS[service.slug] : undefined,
  });

  useBreadcrumb(
    service
      ? [
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.title, href: `/services/${service.slug}` },
        ]
      : []
  );

  // Inject Service + FAQPage schema for this specific pillar. The FAQ block
  // gives Google rich-result real-estate even for niche B2B queries.
  useEffect(() => {
    if (!service) return;
    const url = `https://www.infinititechpartners.com/services/${service.slug}`;
    const faq = [
      {
        q: `Who is ${service.title} for?`,
        a: service.targetCustomer,
      },
      {
        q: `What problems does ${service.title} solve?`,
        a: service.problemsSolved.join(" "),
      },
      {
        q: `What outcomes can we expect?`,
        a: service.businessOutcomes.join(" "),
      },
      {
        q: `What technologies do you use for ${service.title}?`,
        a: service.technologies.join(", "),
      },
    ];
    const node = document.createElement("script");
    node.type = "application/ld+json";
    node.id = SCHEMA_NODE_ID;
    node.text = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": url,
          "name": service.title,
          "url": url,
          "description": service.description,
          "serviceType": service.title,
          "provider": { "@id": "https://www.infinititechpartners.com/#organization" },
          "areaServed": [
            { "@type": "Country", "name": "United States" },
            { "@type": "Country", "name": "United Kingdom" },
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": `${service.title} capabilities`,
            "itemListElement": service.capabilities.map((capability) => ({
              "@type": "Offer",
              "itemOffered": { "@type": "Service", "name": capability },
            })),
          },
        },
        {
          "@type": "FAQPage",
          "mainEntity": faq.map((entry) => ({
            "@type": "Question",
            "name": entry.q,
            "acceptedAnswer": { "@type": "Answer", "text": entry.a },
          })),
        },
      ],
    });
    document.head.appendChild(node);
    return () => {
      document.getElementById(SCHEMA_NODE_ID)?.remove();
    };
  }, [service]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const relatedCaseStudy = caseStudies.find((c) =>
    c.relatedServices.includes(service.slug)
  );

  const otherServices = serviceBuckets.filter((s) => s.slug !== slug);

  return (
    <div className="ip-page">
      <PageHeader
        back={{ href: "/services", label: "All services" }}
        tag="Services"
        title={service.title}
        lead={
          <>
            <strong className="ip-svc-tagline">{service.tagline}</strong>
            {service.description}
          </>
        }
        actions={
          <>
            <Link to="/contact" className="ip-btn ip-btn--primary">
              Get a custom proposal
            </Link>
            <a href="#capabilities" className="ip-btn ip-btn--ghost">
              Explore capabilities
            </a>
          </>
        }
      />

      <section className="ip-section ip-section--tight" aria-label="Key numbers">
        <div className="ip-container">
          <dl className="ip-stats">
            {service.metrics.map((metric) => (
              <div key={metric.label} className="ip-stat">
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ip-section ip-section--line">
        <div className="ip-container ip-svc-fit">
          <div>
            <h2 className="ip-h2">Who this is for</h2>
            <p className="ip-lead">{service.targetCustomer}</p>

            <h3 className="ip-svc-sub" style={{ marginTop: 40 }}>
              Problems we solve
            </h3>
            <ul className="ip-list ip-list--cross ip-list--rows" style={{ marginTop: 0 }}>
              {service.problemsSolved.map((problem) => (
                <li key={problem}>{problem}</li>
              ))}
            </ul>
          </div>

          <div className="ip-card ip-card--tint ip-svc-outcomes">
            <h2>Business outcomes</h2>
            <ul className="ip-list ip-list--check">
              {service.businessOutcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="ip-section ip-section--mist" id="capabilities">
        <div className="ip-container">
          <header className="ip-section-head ip-section-head--solo">
            <h2 className="ip-h2">Our capabilities</h2>
          </header>

          <ul className="ip-list ip-list--check ip-list--rows ip-list--2col">
            {service.capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>

          <div className="ip-svc-tech">
            <h3 className="ip-svc-sub">Technologies we use</h3>
            <ul className="ip-tags">
              {service.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {relatedCaseStudy && (
        <section className="ip-section">
          <div className="ip-container">
            <header className="ip-section-head ip-section-head--solo">
              <h2 className="ip-h2">See this service in action</h2>
            </header>

            <Link to={`/case-studies/${relatedCaseStudy.slug}`} className="ip-card ip-svc-case">
              <div>
                <span className="ip-label">{relatedCaseStudy.industry}</span>
                <h3>{relatedCaseStudy.title}</h3>
                <p>{relatedCaseStudy.subtitle}</p>
                <span className="ip-link">Read the case study</span>
              </div>
              <dl className="ip-stats">
                {relatedCaseStudy.outcomes.slice(0, 2).map((outcome) => (
                  <div key={outcome.description} className="ip-stat">
                    <dt>{outcome.description}</dt>
                    <dd>{outcome.metric}</dd>
                  </div>
                ))}
              </dl>
            </Link>
          </div>
        </section>
      )}

      <section className="ip-section ip-section--line">
        <div className="ip-container">
          <header className="ip-section-head ip-section-head--solo">
            <h2 className="ip-h2">Explore other services</h2>
          </header>

          <div className="ip-services ip-svc-others">
            {otherServices.map((otherService) => (
              <Link
                key={otherService.slug}
                to={`/services/${otherService.slug}`}
                className="ip-service"
              >
                <span className="ip-service-icon ip-icon">{iconMap[otherService.icon]}</span>
                <h3>{otherService.title}</h3>
                <p>{otherService.tagline}</p>
                <ArrowUpRight className="ip-service-arrow" size={22} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Ready to get started?"
        text={`Let's discuss your ${service.shortTitle.toLowerCase()} needs and how we can help you achieve your business goals.`}
      />
    </div>
  );
};
