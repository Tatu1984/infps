import { Link } from "react-router-dom";
import { problemSolutionContent } from "@/data/services-restructured";
import { Check, X } from "lucide-react";

const commitments = [
  "Deep technical capability",
  "Fast execution",
  "Production-ready systems",
  "End-to-end ownership",
];

export const ProblemSolutionSection = () => (
  <section className="ip-section ip-shift">
    <div className="ip-container ip-shift-grid">
      <div className="ip-shift-problem">
        <h2 className="ip-h2">{problemSolutionContent.title}</h2>
        <ul>
          {problemSolutionContent.problems.map((problem) => (
            <li key={problem.text}>
              <X size={18} aria-hidden="true" />
              {problem.text}
            </li>
          ))}
        </ul>
      </div>

      <div className="ip-shift-solution">
        <h2 className="ip-h3">{problemSolutionContent.solutionTitle}</h2>
        <p>{problemSolutionContent.solutionText}</p>
        <ul>
          {commitments.map((item) => (
            <li key={item}>
              <Check size={18} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <Link to="/about" className="ip-link ip-link--on-dark">
          How we work with clients
        </Link>
      </div>
    </div>
  </section>
);
