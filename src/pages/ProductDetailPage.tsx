import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { PageHeader, PageCta } from "@/components/common";
import { Icon, DemoAccessModal, type IconName } from "@/components/ui";
import { products, productDetails } from "@/data/data";
import { ExternalLink } from "lucide-react";
import { getProductScreenshots } from "@/utils/screenshots";
import "@/styles/pages/products.css";

interface GalleryProps {
  images: string[];
  name: string;
}

/** Screenshot viewer: one large image, thumbnails to switch. No autoplay. */
const Gallery = ({ images, name }: GalleryProps) => {
  const [active, setActive] = useState(0);
  const current = images[Math.min(active, images.length - 1)];

  return (
    <div className="ip-prod-gallery">
      <span className="ip-shot ip-prod-gallery-main">
        <img src={current} alt={`${name} screenshot ${active + 1} of ${images.length}`} decoding="async" />
      </span>
      {images.length > 1 && (
        <div className="ip-prod-gallery-thumbs" role="group" aria-label={`${name} screenshots`}>
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className={i === active ? "is-active" : ""}
              aria-label={`Show screenshot ${i + 1}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <img src={src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const ProductDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();

  const product = products.find((p) => p.slug === slug);
  const details = productDetails.find((d) => d.slug === slug);

  const screenshots = slug ? getProductScreenshots(slug) : [];

  const [demoModalOpen, setDemoModalOpen] = useState(false);

  if (!product) {
    return (
      <div className="ip-page">
        <PageHeader
          back={{ href: "/products", label: "Back to products" }}
          title="Product not found"
          lead="This product page does not exist. Browse the full list to find what you need."
          actions={
            <Link to="/products" className="ip-btn ip-btn--primary">
              Browse all products
            </Link>
          }
        />
      </div>
    );
  }

  const hasPortalLabels = details?.portals?.some((p) => p.description?.includes("Portal"));

  return (
    <div className="ip-page">
      <PageHeader
        back={{ href: "/products", label: "Back to products" }}
        tag={product.category}
        title={details?.heroTitle || product.name}
        lead={
          <>
            <strong className="ip-prod-hero-tagline">{product.tagline}</strong>
            {details?.heroDescription || product.desc}
          </>
        }
        actions={
          <>
            {product.demoUrl && (
              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="ip-btn ip-btn--primary"
              >
                <ExternalLink size={18} aria-hidden="true" />
                View live demo
              </button>
            )}
            <Link to="/contact" className="ip-btn ip-btn--ghost">
              Request quote
            </Link>
          </>
        }
        aside={
          screenshots.length > 0 ? (
            <Gallery key={product.slug} images={screenshots} name={product.name} />
          ) : (
            <div className="ip-prod-placeholder">
              <Icon name={product.icon as IconName} size={72} />
              <span>{product.name}</span>
            </div>
          )
        }
      />

      {/* Key numbers and technology */}
      <section className="ip-section ip-section--tight">
        <div className="ip-container">
          {details?.stats && (
            <dl className="ip-stats ip-prod-stats">
              {details.stats.map((stat) => (
                <div key={stat.label} className="ip-stat">
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="ip-prod-stack">
            <h2 className="ip-h4">Technology stack</h2>
            <ul className="ip-tags">
              {product.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Core modules */}
      {details?.modules && (
        <section className="ip-section ip-section--mist">
          <div className="ip-container">
            <header className="ip-section-head">
              <h2 className="ip-h2">Core modules</h2>
              <p>What {product.name} covers out of the box.</p>
            </header>
            <div className="ip-grid ip-grid--3">
              {details.modules.map((module) => (
                <div key={module.title} className="ip-card ip-prod-module">
                  <span className="ip-icon">
                    <Icon name={module.icon as IconName} size={22} />
                  </span>
                  <h3>{module.title}</h3>
                  <p>{module.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Portals / roles */}
      {details?.portals && (
        <section className="ip-section">
          <div className="ip-container">
            <header className="ip-section-head ip-section-head--solo">
              <h2 className="ip-h2">
                {hasPortalLabels ? "Role-based portals" : "Platform components"}
              </h2>
            </header>
            <div className="ip-grid ip-grid--3 ip-grid--roomy">
              {details.portals.map((portal) => (
                <div key={portal.title} className="ip-ruled ip-prod-portal">
                  <h3>{portal.title}</h3>
                  {portal.description && <p>{portal.description}</p>}
                  <ul className="ip-list ip-list--check">
                    {portal.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Complete features */}
      {details?.completeFeatures && (
        <section className="ip-section ip-section--line">
          <div className="ip-container ip-prod-features">
            <h2 className="ip-h2">Complete feature list</h2>
            <ul className="ip-list ip-list--check ip-list--rows ip-list--2col">
              {details.completeFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Demo access modal, shared by both live demo buttons */}
      {product.demoUrl && (
        <DemoAccessModal
          open={demoModalOpen}
          onClose={() => setDemoModalOpen(false)}
          productName={product.name}
          productSlug={product.slug}
          demoUrl={product.demoUrl}
        />
      )}

      <PageCta
        title="Ready to get started?"
        text="Get a production-ready solution customized to your specific needs."
        action="Contact sales"
      >
        {product.demoUrl && (
          <button
            type="button"
            onClick={() => setDemoModalOpen(true)}
            className="ip-btn ip-btn--ghost"
          >
            <ExternalLink size={18} aria-hidden="true" />
            Try live demo
          </button>
        )}
      </PageCta>
    </div>
  );
};
