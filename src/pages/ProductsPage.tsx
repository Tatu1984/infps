import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, PageCta } from "@/components/common";
import { Icon, type IconName } from "@/components/ui";
import { products } from "@/data/data";
import { usePageMeta } from "@/hooks";
import { getProductScreenshots } from "@/utils/screenshots";
import "@/styles/pages/products.css";

export const ProductsPage = () => {
  usePageMeta({
    title: "SaaS Products by Infiniti Tech Partners",
    description:
      "Production-ready SaaS tools built by our engineering team — AI automation, compliance, and enterprise platform accelerators for growth-stage companies.",
    canonical: "/products",
    keywords:
      "enterprise SaaS products, HRMS software, accounting software platform, fleet management software, school ERP, B2B marketplace platform, healthcare ERP software",
  });

  return (
    <div className="ip-page">
      <PageHeader
        tag="Our products"
        title="Production-ready enterprise products"
        lead="Production-ready enterprise solutions built with modern technologies—ready to deploy and scale."
        meta={
          <span>
            <strong>{products.length}</strong> products, each one customizable to how your team works
          </span>
        }
      />

      <section className="ip-section ip-section--tight">
        <div className="ip-container">
          <ul className="ip-prod-list">
            {products.map((product) => {
              const shot = getProductScreenshots(product.slug)[0];
              return (
                <li key={product.slug}>
                  <Link to={`/products/${product.slug}`} className="ip-prod-row">
                    <span className={`ip-prod-thumb ${shot ? "" : "ip-prod-thumb--empty"}`}>
                      {shot ? (
                        <img
                          src={shot}
                          alt={`${product.name} screenshot`}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <Icon name={product.icon as IconName} size={44} />
                      )}
                    </span>

                    <div className="ip-prod-body">
                      <p className="ip-label">{product.category}</p>
                      <h2 className="ip-prod-name">
                        {product.name}
                        <ArrowUpRight size={22} aria-hidden="true" />
                      </h2>
                      <p className="ip-prod-tagline">{product.tagline}</p>
                      <p className="ip-prod-desc">{product.desc}</p>

                      <div className="ip-prod-facts">
                        <div>
                          <h3>Highlights</h3>
                          <p>{product.highlights}</p>
                        </div>
                        <div>
                          <h3>Key features</h3>
                          <ul className="ip-list">
                            {product.features.map((feature) => (
                              <li key={feature}>{feature}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <ul className="ip-tags ip-prod-tags" aria-label="Technologies">
                        {product.technologies.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <PageCta
        title="Ready to transform your business?"
        text="Our products are production-ready and can be customized to fit your specific needs."
        action="Get in touch"
      />
    </div>
  );
};
