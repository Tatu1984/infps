import { Link } from "react-router-dom";
import { PageHeader, PageCta } from "@/components/common";
import { Icon, type IconName } from "@/components/ui";
import { services } from "@/data/data";
import "@/styles/pages/services.css";

export const ServicesPage = () => {
  return (
    <div className="ip-page">
      <PageHeader
        tag="Services"
        title="Engineering-grade technology solutions"
        lead="Built for scale, security, and real-world performance. Our capabilities cover modern data center design, cloud engineering, enterprise automation, cybersecurity, advanced networking, smart city deployments, AI/ML systems, blockchain development, and full-stack digital product engineering."
      />

      <section className="ip-section">
        <div className="ip-container">
          <div className="ip-grid ip-grid--2">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="ip-card ip-svc-card"
              >
                <div className="ip-svc-card-head">
                  <span className="ip-icon">
                    <Icon name={service.icon as IconName} />
                  </span>
                  <h3>{service.title}</h3>
                </div>
                <p>{service.desc}</p>
                <ul className="ip-list ip-list--2col" aria-label="Key features">
                  {service.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Need a custom solution?"
        text="We can tailor our services to meet your specific requirements."
        action="Contact us"
      />
    </div>
  );
};
