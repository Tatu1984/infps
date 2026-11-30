import { processSteps } from "@/data/data";

export const ProcessSection = () => (
  <section id="process" className="ip-section">
    <div className="ip-container">
      <header className="ip-section-head">
        <h2 className="ip-h2">How an engagement runs</h2>
        <p>
          The same five steps on every project, with clear milestones and
          acceptance criteria agreed before any code is written.
        </p>
      </header>

      <ol className="ip-process">
        {processSteps.map((step) => (
          <li key={step.num} className="ip-step">
            <span className="ip-step-num">{step.num}</span>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
            <ul>
              {step.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
