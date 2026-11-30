import "@/styles/pages/team.css";
import { PageHeader, PageCta } from "@/components/common";
import { team } from "@/data/data";
import { usePageMeta } from "@/hooks";

export const TeamPage = () => {
  usePageMeta({
    title: "Our Team | Senior Engineers Behind Infiniti Tech Partners",
    description:
      "Meet the senior engineers and architects building cloud, security and AI systems for growth-stage US and UK companies at Infiniti Tech Partners.",
    canonical: "/team",
    keywords:
      "engineering consultancy team, senior software engineers, cloud architects, AI engineers, technology consulting team",
  });

  return (
    <div className="ip-page">
      <PageHeader
        tag="Our team"
        title="Meet the experts"
        lead="A talented team of professionals dedicated to delivering excellence."
      />

      <section className="ip-section">
        <div className="ip-container">
          <ul className="ip-team-grid">
            {team.map((member) => (
              <li key={member.name} className="ip-team-member">
                <span className="ip-team-avatar" aria-hidden="true">
                  {member.avatar}
                </span>
                <div>
                  <h2 className="ip-team-name">{member.name}</h2>
                  <p className="ip-team-role">{member.role}</p>
                  <p className="ip-team-bio">{member.bio}</p>
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ip-team-link"
                      aria-label={`${member.name} on LinkedIn`}
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                      LinkedIn
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCta
        title="Want to join our team?"
        text="We're always looking for talented individuals to join our growing team."
        action="View careers"
        href="/careers"
      />
    </div>
  );
};
