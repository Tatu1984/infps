import { Link } from "react-router-dom";
import { serviceBuckets } from "@/data/services-restructured";
import { ArrowUpRight, Layers, Server, Shield, Brain } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  layers: <Layers size={22} aria-hidden="true" />,
  server: <Server size={22} aria-hidden="true" />,
  shield: <Shield size={22} aria-hidden="true" />,
  brain: <Brain size={22} aria-hidden="true" />,
};

export const ServicesBucketsSection = () => (
  <section className="ip-section" id="services">
    <div className="ip-container">
      <header className="ip-section-head">
        <h2 className="ip-h2">Four practices, one accountable team</h2>
        <p>
          From custom platforms to secure infrastructure, we deliver
          production-ready systems that scale with your business.
        </p>
      </header>

      <div className="ip-services">
        {serviceBuckets.map((service) => (
          <Link key={service.slug} to={`/services/${service.slug}`} className="ip-service">
            <span className="ip-service-icon">{iconMap[service.icon]}</span>
            <h3>{service.title}</h3>
            <p>{service.tagline}</p>
            <ul>
              {service.businessOutcomes.slice(0, 2).map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
            <ArrowUpRight className="ip-service-arrow" size={22} aria-hidden="true" />
          </Link>
        ))}
      </div>

      <p className="ip-section-foot">
        <Link to="/services" className="ip-link">
          See all services and capabilities
        </Link>
      </p>
    </div>
  </section>
);
