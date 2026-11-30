import "@/styles/pages/versions.css";
import { Link } from "react-router-dom";
import { PageHeader, PageCta } from "@/components/common";
import { versions } from "@/data/data";

export const PreviousVersionsPage = () => {
  return (
    <div className="ip-page">
      <PageHeader
        tag="Version history"
        title="Previous versions"
        lead="Track the evolution of our website through different versions and updates."
      />

      <section className="ip-section">
        <div className="ip-container">
          <ol className="ip-versions-list" reversed>
            {versions.map((version) => {
              const label = version.isLatest ? "Open the current site" : `Open ${version.version}`;
              return (
                <li key={version.version} className="ip-versions-item">
                  <p className="ip-versions-number">
                    {version.version}
                    {version.isLatest && <span className="ip-versions-latest">Latest</span>}
                  </p>
                  <div>
                    <h2 className="ip-h3">{version.header}</h2>
                    <p className="ip-versions-desc">{version.description}</p>
                    {version.link &&
                      (version.link.startsWith("http") ? (
                        <a
                          href={version.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ip-link"
                        >
                          {label}
                        </a>
                      ) : (
                        <Link to={version.link} className="ip-link">
                          {label}
                        </Link>
                      ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <PageCta
        title="Ready to build something great?"
        text="We continuously improve and evolve. Let's discuss your next project."
        action="Get in touch"
      />
    </div>
  );
};
