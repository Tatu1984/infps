import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "@/styles/pages/location.css";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, PageCta } from "@/components/common";
import { usePageMeta } from "@/hooks";
import { getLocation } from "@/data/locations";

const SCHEMA_NODE_ID = "location-jsonld";

/**
 * Single-component geo landing page. Driven by data in src/data/locations.ts —
 * adding a new city is just a data-file entry, no new route, no new component.
 */
export const LocationPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = slug ? getLocation(slug) : undefined;

  usePageMeta(
    location
      ? {
          title: `${location.headline} | Infiniti Tech Partners`,
          description: location.metaTeaser,
          canonical: `/locations/${location.slug}`,
          keywords: location.keywords,
        }
      : {
          title: "Locations | Infiniti Tech Partners",
          description: "Enterprise technology consulting in the US and UK.",
          canonical: "/locations",
        }
  );

  // Inject a Service + ProfessionalService node scoped to this geo so search
  // engines can associate the location with the offered services.
  useEffect(() => {
    if (!location) return;
    const countryName = location.country === "UK" ? "United Kingdom" : "United States";
    const node = document.createElement("script");
    node.type = "application/ld+json";
    node.id = SCHEMA_NODE_ID;
    node.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": `Infiniti Tech Partners — ${location.city}`,
      "url": `https://www.infinititechpartners.com/locations/${location.slug}`,
      "areaServed": {
        "@type": "City",
        "name": location.city,
        "containedInPlace": { "@type": "Country", "name": countryName },
      },
      "serviceType": location.servicePillars.map((p) => p.title),
      "provider": { "@id": "https://www.infinititechpartners.com/#organization" },
    });
    document.head.appendChild(node);
    return () => {
      document.getElementById(SCHEMA_NODE_ID)?.remove();
    };
  }, [location]);

  if (!location) {
    return (
      <div className="ip-page">
        <PageHeader
          tag="Locations"
          title="Location not found"
          lead="We couldn't find that location. Try London or New York."
          actions={
            <>
              <Link to="/locations/london" className="ip-btn ip-btn--ghost">
                London
              </Link>
              <Link to="/locations/new-york" className="ip-btn ip-btn--ghost">
                New York
              </Link>
              <Link to="/contact" className="ip-btn ip-btn--primary">
                Talk to us anyway
              </Link>
            </>
          }
        />
      </div>
    );
  }

  return (
    <div className="ip-page">
      <PageHeader
        tag={`${location.city}, ${location.country}`}
        title={location.headline}
        lead={location.metaTeaser}
        actions={
          <Link to="/contact" className="ip-btn ip-btn--primary">
            Start a conversation
          </Link>
        }
      />

      <section className="ip-section">
        <div className="ip-container ip-split">
          <div className="ip-location-intro">
            {location.intro.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <aside className="ip-location-industries">
            <h2 className="ip-h4">Industries we serve in {location.city}</h2>
            <ul className="ip-list ip-list--rows">
              {location.industries.map((industry) => (
                <li key={industry}>{industry}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="ip-section ip-section--mist">
        <div className="ip-container">
          <header className="ip-section-head">
            <h2 className="ip-h2">What we deliver</h2>
            <p>
              The same four practices we run everywhere, delivered for{" "}
              {location.city} teams by senior engineers.
            </p>
          </header>

          <div className="ip-services">
            {location.servicePillars.map((pillar) => (
              <Link key={pillar.title} to={pillar.href} className="ip-service ip-location-pillar">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <span className="ip-link">Explore services</span>
                <ArrowUpRight className="ip-service-arrow" size={22} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title={`Have a project in ${location.city}?`}
        text="Talk to a senior engineer about your roadmap — typically within one business day."
        action="Start a conversation"
      />
    </div>
  );
};
