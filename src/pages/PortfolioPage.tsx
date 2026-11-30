import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, PageCta } from "@/components/common";
import { projects } from "@/data/data";
import { usePageMeta } from "@/hooks";
import "@/styles/pages/portfolio.css";

export const PortfolioPage = () => {
  usePageMeta({
    title: "Portfolio | Custom Software & Platform Engineering Projects",
    description:
      "Explore enterprise software, cloud platforms and AI systems Infiniti Tech Partners has shipped across fintech, healthtech, logistics and proptech for US and UK clients.",
    canonical: "/portfolio",
    keywords:
      "custom software portfolio, enterprise platform engineering examples, fintech software development, healthtech software portfolio, logistics platform case studies",
  });

  return (
    <div className="ip-page">
      <PageHeader
        tag="Our work"
        title="Featured projects"
        lead="Explore our portfolio of successful projects across various industries."
      />

      <section className="ip-section ip-section--tight">
        <div className="ip-container">
          <ul className="ip-port-list">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link to={`/portfolio/${project.slug}`} className="ip-port-row">
                  <p className="ip-label">{project.category}</p>
                  <div className="ip-port-row-main">
                    <h2>{project.title}</h2>
                    <p>{project.desc}</p>
                  </div>
                  <ul className="ip-tags" aria-label="Technologies">
                    {project.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  <ArrowUpRight className="ip-port-arrow" size={24} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCta
        title="Have a project in mind?"
        text="Let's bring your vision to life with our expertise."
        action="Start your project"
      />
    </div>
  );
};
