import "@/styles/pages/about.css";
import { PageHeader, PageCta } from "@/components/common";
import { Icon } from "@/components/ui";
import {
  aboutFounderStory,
  aboutServicesExpanded,
  aboutOperatingPrinciples,
  aboutClientReasons,
  aboutMotto,
  aboutVision,
  aboutCommitment,
  aboutClosingStatement,
  stats,
} from "@/data/data";
import { usePageMeta } from "@/hooks";

const journeyMilestones = [
  {
    year: "2020",
    title: "The Beginning",
    description:
      "Started as a specialized engineering unit focused on modern data centers and cloud integrations.",
  },
  {
    year: "2022",
    title: "Expansion",
    description:
      "Expanded into DevOps, cybersecurity, and smart city solutions as client demands grew.",
  },
  {
    year: "2024",
    title: "Full-Stack Firm",
    description:
      "Evolved into a full-stack technology engineering firm with AI/ML and blockchain capabilities.",
  },
  {
    year: "Now",
    title: "Global Reach",
    description:
      "Supporting clients worldwide from startups to enterprises with scalable solutions.",
  },
];

export const AboutPage = () => {
  usePageMeta({
    title: "About Infiniti Tech Partners | Engineering-Led Consultancy",
    description:
      "An engineering-led technology consultancy serving growth-stage US and UK companies. Custom software, cloud, security and AI — built by senior engineers, not pitch decks.",
    canonical: "/about",
    keywords:
      "engineering-led consultancy, enterprise technology consulting firm, senior engineering team, growth-stage technology partner, technology consultancy US UK",
  });

  return (
    <div className="ip-page">
      <PageHeader
        tag="About us"
        title="Engineering the future"
        lead="A founder who built, broke, and rebuilt technology until it made sense."
      />

      {/* Founder story */}
      <section className="ip-section">
        <div className="ip-container">
          <div className="ip-about-story">
            <h2 className="ip-h2">Our story</h2>
            <div className="ip-about-story-text">
              {aboutFounderStory.map((paragraph, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: paragraph }} />
              ))}
            </div>
          </div>

          <dl className="ip-stats ip-about-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="ip-stat">
                <dt>{stat.label}</dt>
                <dd>
                  {stat.value}
                  {stat.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Journey */}
      <section className="ip-section ip-section--mist">
        <div className="ip-container">
          <header className="ip-section-head">
            <h2 className="ip-h2">How we evolved</h2>
            <p>
              From a specialist data center unit to a full-stack engineering
              firm, one capability at a time.
            </p>
          </header>

          <ol className="ip-about-journey">
            {journeyMilestones.map((milestone) => (
              <li key={milestone.year}>
                <span className="ip-about-journey-year">{milestone.year}</span>
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Expertise */}
      <section className="ip-section">
        <div className="ip-container">
          <header className="ip-section-head ip-section-head--solo">
            <h2 className="ip-h2">What we excel at</h2>
          </header>
          <ul className="ip-list ip-list--rows ip-list--2col ip-about-expertise">
            {aboutServicesExpanded.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Philosophy */}
      <section className="ip-section ip-section--tight">
        <div className="ip-container">
          <div className="ip-about-drive">
            <div>
              <h2 className="ip-label">What drives us</h2>
              <blockquote className="ip-about-motto">{aboutMotto}</blockquote>
            </div>
            <div>
              <h3 className="ip-h4">Our teams operate with</h3>
              <ul className="ip-list ip-list--check ip-about-principles">
                {aboutOperatingPrinciples.map((principle) => (
                  <li key={principle}>{principle}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why clients choose us */}
      <section className="ip-section">
        <div className="ip-container">
          <header className="ip-section-head">
            <h2 className="ip-h2">Why clients choose us</h2>
            <p>
              Not because of geography. Not because of cost.{" "}
              <strong className="ip-about-strong">
                Because we deliver technology that performs.
              </strong>
            </p>
          </header>

          <ul className="ip-grid ip-grid--3 ip-grid--roomy ip-about-reasons">
            {aboutClientReasons.map((reason) => (
              <li key={reason.text} className="ip-ruled">
                <p>{reason.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Vision and commitment */}
      <section className="ip-section ip-section--mist">
        <div className="ip-container">
          <div className="ip-grid ip-grid--2 ip-grid--roomy">
            <div className="ip-about-vc">
              <span className="ip-icon">
                <Icon name="telescope" />
              </span>
              <h2 className="ip-h3">Our vision</h2>
              <p>{aboutVision}</p>
            </div>
            <div className="ip-about-vc">
              <span className="ip-icon">
                <Icon name="shield" />
              </span>
              <h2 className="ip-h3">Our commitment</h2>
              <p>{aboutCommitment}</p>
            </div>
          </div>

          <p className="ip-about-closing">{aboutClosingStatement}</p>
        </div>
      </section>

      <PageCta
        title="Ready to work with us?"
        text="Let's discuss how we can help transform your business."
        action="Get in touch"
      />
    </div>
  );
};
