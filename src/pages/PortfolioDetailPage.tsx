import { useParams, Link } from "react-router-dom";
import { PageHeader, PageCta } from "@/components/common";
import { projects, projectDetails } from "@/data/data";
import "@/styles/pages/portfolio.css";

export const PortfolioDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();

  const project = projects.find((p) => p.slug === slug);
  const details = projectDetails.find((d) => d.slug === slug);

  if (!project || !details) {
    return (
      <div className="ip-page">
        <PageHeader
          back={{ href: "/portfolio", label: "Back to portfolio" }}
          title="Project not found"
          lead="This project page does not exist. Browse the portfolio to see our work."
          actions={
            <Link to="/portfolio" className="ip-btn ip-btn--primary">
              Browse the portfolio
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="ip-page">
      <PageHeader
        back={{ href: "/portfolio", label: "Back to portfolio" }}
        tag={details.category}
        title={details.title}
        lead={
          <>
            <strong className="ip-port-subtitle">{details.subtitle}</strong>
            {details.heroDescription}
          </>
        }
        aside={
          <dl className="ip-card ip-port-facts">
            {details.timeline && (
              <div>
                <dt>Timeline</dt>
                <dd>{details.timeline}</dd>
              </div>
            )}
            {details.teamSize && (
              <div>
                <dt>Team size</dt>
                <dd>{details.teamSize}</dd>
              </div>
            )}
            <div>
              <dt>Technologies</dt>
              <dd>
                <ul className="ip-tags">
                  {details.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        }
      />

      {/* Challenge and mission */}
      <section className="ip-section">
        <div className="ip-container ip-grid ip-grid--2 ip-grid--roomy">
          <div>
            <h2 className="ip-h2">The challenge</h2>
            <p className="ip-port-text">{details.challenge}</p>
          </div>
          <div className="ip-card ip-card--navy ip-port-mission">
            <h2 className="ip-h3">Our mission</h2>
            <p>{details.mission}</p>
            <ul className="ip-list ip-list--check">
              {details.missionPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="ip-section ip-section--mist">
        <div className="ip-container ip-port-cols">
          <h2 className="ip-h2">What we delivered</h2>
          <ul className="ip-list ip-list--check ip-list--rows ip-list--2col">
            {details.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pain points and solutions */}
      <section className="ip-section">
        <div className="ip-container">
          <header className="ip-section-head ip-section-head--solo">
            <h2 className="ip-h2">Pain points and solutions</h2>
          </header>
          <div className="ip-port-pairs" role="table" aria-label="Pain points and solutions">
            <div className="ip-port-pair ip-port-pair--head" role="row">
              <span role="columnheader">Challenge</span>
              <span role="columnheader">Solution</span>
            </div>
            {details.painPoints.map((item) => (
              <div key={item.challenge} className="ip-port-pair" role="row">
                <p role="cell" data-label="Challenge">
                  {item.challenge}
                </p>
                <p role="cell" data-label="Solution">
                  {item.solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results and testimonial */}
      <section className="ip-section ip-section--line">
        <div className="ip-container ip-port-cols">
          <h2 className="ip-h2">Results and impact</h2>
          <div>
            <ul className="ip-list ip-list--check ip-list--rows ip-port-results">
              {details.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
            {details.testimonial && (
              <blockquote className="ip-quote ip-port-quote">
                <p>{details.testimonial.quote}</p>
                <footer>
                  <strong>{details.testimonial.author}</strong>
                  {details.testimonial.role}
                </footer>
              </blockquote>
            )}
          </div>
        </div>
      </section>

      <PageCta
        title="Have a similar project?"
        text="Let's discuss how we can help bring your vision to life."
        action="Get in touch"
      />
    </div>
  );
};
