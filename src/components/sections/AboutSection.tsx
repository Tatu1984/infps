import { Icon, type IconName } from "@/components/ui";
import { values } from "@/data/data";

export const AboutSection = () => (
  <section id="about" className="ip-section">
    <div className="ip-container">
      <header className="ip-section-head">
        <h2 className="ip-h2">Your technology should be an advantage</h2>
        <p>
          We help growth-stage companies ship enterprise-grade systems that
          scale with the business, without the overhead of building a large
          internal team.
        </p>
      </header>

      <div className="ip-values">
        {values.map((value) => (
          <div key={value.title} className="ip-value">
            <span className="ip-value-icon">
              <Icon name={value.icon as IconName} />
            </span>
            <h3>{value.title}</h3>
            <p>{value.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
