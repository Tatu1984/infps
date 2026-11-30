import { Link } from "react-router-dom";
import { caseStudies } from "@/data/services-restructured";

const FEATURED_COUNT = 3;

export const CaseStudiesSection = () => {
  const featured = caseStudies.slice(0, FEATURED_COUNT);

  return (
    <section className="ip-section ip-section--mist" id="case-studies">
      <div className="ip-container">
        <header className="ip-section-head">
          <h2 className="ip-h2">Results our clients can measure</h2>
          <p>
            Real projects with outcomes you can check. Each case study covers
            the problem, what we built and what changed.
          </p>
        </header>

        <div className="ip-cases">
          {featured.map((study) => (
            <Link key={study.slug} to={`/case-studies/${study.slug}`} className="ip-case">
              <p className="ip-case-industry">{study.industry}</p>
              <p className="ip-case-metric">
                <strong>{study.outcomes[0].metric}</strong>
                {study.outcomes[0].description}
              </p>
              <h3>{study.title}</h3>
              <p className="ip-case-sub">{study.subtitle}</p>
              <ul className="ip-tags">
                {study.technologies.slice(0, 4).map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <span className="ip-link">Read the case study</span>
            </Link>
          ))}
        </div>

        <p className="ip-section-foot">
          <Link to="/case-studies" className="ip-link">
            View all {caseStudies.length} case studies
          </Link>
        </p>
      </div>
    </section>
  );
};
