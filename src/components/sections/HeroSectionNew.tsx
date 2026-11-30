import { Link } from "react-router-dom";
import { heroContent, serviceBuckets } from "@/data/services-restructured";

// One continuous figure-eight: the four practices sit on the same loop, so
// work never gets handed "over the wall" between teams.
const LOOP_PATH =
  "M280 160C236 100 196 64 150 64a96 96 0 0 0 0 192c46 0 86-36 130-96c44-60 84-96 130-96a96 96 0 0 1 0 192c-46 0-86-36-130-96Z";

const NODES = [
  { x: 150, y: 64, labelY: 34, slug: "enterprise-platforms" },
  { x: 150, y: 256, labelY: 296, slug: "infrastructure-cloud" },
  { x: 410, y: 64, labelY: 34, slug: "security-compliance" },
  { x: 410, y: 256, labelY: 296, slug: "ai-automation" },
];

export const HeroSectionNew = () => {
  const nodes = NODES.map((node, i) => ({
    ...node,
    label: (serviceBuckets.find((s) => s.slug === node.slug) ?? serviceBuckets[i])?.shortTitle ?? "",
  }));

  return (
    <section id="home" className="ip-hero">
      <div className="ip-container ip-hero-grid">
        <div className="ip-hero-copy">
          <h1 className="ip-hero-title">
            {/* Keep hyphenated words such as "growth-stage" on one line. */}
            {heroContent.headline
              .join(" ")
              .split(" ")
              .map((word, i) => (
                <span key={i}>
                  {i > 0 && " "}
                  {word.includes("-") ? <span className="ip-nowrap">{word}</span> : word}
                </span>
              ))}
          </h1>
          <p className="ip-hero-lead">{heroContent.subheadline}</p>

          <div className="ip-hero-actions">
            <Link to="/contact" className="ip-btn ip-btn--primary">
              {heroContent.primaryCTA}
            </Link>
            <Link to="/case-studies" className="ip-btn ip-btn--ghost">
              {heroContent.secondaryCTA}
            </Link>
          </div>

          <p className="ip-hero-proof">{heroContent.badge}</p>
        </div>

        <figure className="ip-hero-figure">
          <svg
            className="ip-loop"
            viewBox="0 0 560 330"
            role="img"
            aria-label={`One delivery loop covering ${nodes.map((n) => n.label).join(", ")}`}
          >
            <path className="ip-loop-track" d={LOOP_PATH} />
            <path className="ip-loop-line" d={LOOP_PATH} pathLength={1} />
            <circle className="ip-loop-runner" r="9" />
            {nodes.map((node, i) => (
              <g key={node.slug} className="ip-loop-node" style={{ animationDelay: `${0.9 + i * 0.22}s` }}>
                <circle cx={node.x} cy={node.y} r="13" />
                <text x={node.x} y={node.labelY} textAnchor="middle">
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
          <figcaption>
            One team owns the whole loop, so nothing is handed over a wall
            between build, run, secure and automate.
          </figcaption>
        </figure>
      </div>

      <div className="ip-container">
        <div className="ip-partners">
          <span>Technology partners</span>
          <img
            src="/ip-badge-hotizontal-digital/ip-badge-horizontal-3000.png"
            alt="Intel Partner"
            width={120}
            height={60}
            decoding="async"
          />
          <img
            src="/Proxmox_logos_full_lockup_SVG/proxmox-authorized-reseller-logo-color-1280px.png"
            alt="Proxmox Authorized Reseller"
            width={60}
            height={60}
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
};
