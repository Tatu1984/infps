import { useState, FormEvent } from "react";
import "@/styles/pages/contact.css";
import "@/styles/pages/careers.css";
import { PageHeader } from "@/components/common";
import { contactInfo } from "@/data/data";
import { serviceBuckets } from "@/data/services-restructured";
import { usePageMeta } from "@/hooks";

// Same Web3Forms inbox as the contact form; the subject line marks it as an application.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

type Status = "idle" | "submitting" | "success" | "error";

const OTHER_AREA = "Something else";

export const CareersPage = () => {
  usePageMeta({
    title: "Careers | Join Infiniti Tech Partners",
    description:
      "Work on enterprise platforms, cloud infrastructure, security and AI systems with the Infiniti Tech Partners engineering team. Tell us about yourself.",
    canonical: "/careers",
    keywords:
      "Infiniti Tech Partners careers, software engineering jobs, cloud engineering jobs, security engineering jobs, AI engineering jobs",
  });

  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real users never fill this hidden field; bots do.
    if (data.get("botcheck")) return;

    if (!WEB3FORMS_KEY) {
      setStatus("error");
      setErrorMsg("Form isn't configured yet. Set VITE_WEB3FORMS_KEY in your environment.");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", `Career application: ${data.get("name")} (${data.get("area")})`);
    data.append("from_name", "Infiniti Tech Partners Website (Careers)");

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();

      if (json.success) {
        setStatus("success");
        form.reset();
        (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.(
          "event",
          "career_application",
          { event_category: "careers" }
        );
      } else {
        setStatus("error");
        setErrorMsg(json.message || `We couldn't send your application. Email it to ${contactInfo.email} instead.`);
      }
    } catch {
      setStatus("error");
      setErrorMsg(`We couldn't reach the server. Email your application to ${contactInfo.email} instead.`);
    }
  };

  return (
    <div className="ip-page">
      <PageHeader
        tag="Careers"
        title="Build systems that companies run on"
        lead="We're always glad to hear from engineers who want to work across platforms, cloud, security and AI. Tell us about yourself and the work you want to do."
      />

      <section className="ip-section">
        <div className="ip-container ip-split ip-contact-split">
          <div className="ip-contact-main">
            <h2 className="ip-h3">Apply to join the team</h2>
            <p className="ip-contact-intro">
              There is no fixed list of openings. Send your details and we will
              get back to you if there is a fit.
            </p>

            {status === "success" ? (
              <div className="ip-note ip-note--ok ip-contact-success" role="status">
                <h3 className="ip-h4">Application sent.</h3>
                <p>Thank you. We read every application and will reply by email if there is a fit.</p>
              </div>
            ) : (
              <form className="ip-form ip-contact-form" onSubmit={handleSubmit}>
                {/* Honeypot — hidden from humans, catches bots. */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  style={{ display: "none" }}
                  aria-hidden="true"
                />
                <div className="ip-contact-row">
                  <div className="ip-field">
                    <label htmlFor="career-name">Name</label>
                    <input className="ip-input" type="text" id="career-name" name="name" placeholder="Your name" autoComplete="name" required />
                  </div>
                  <div className="ip-field">
                    <label htmlFor="career-email">Email</label>
                    <input className="ip-input" type="email" id="career-email" name="email" placeholder="you@example.com" autoComplete="email" required />
                  </div>
                </div>
                <div className="ip-contact-row">
                  <div className="ip-field">
                    <label htmlFor="career-area">Area you want to work in</label>
                    <select className="ip-input" id="career-area" name="area" defaultValue={serviceBuckets[0]?.title} required>
                      {serviceBuckets.map((service) => (
                        <option key={service.slug} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value={OTHER_AREA}>{OTHER_AREA}</option>
                    </select>
                  </div>
                  <div className="ip-field">
                    <label htmlFor="career-link">LinkedIn, GitHub or portfolio link</label>
                    <input className="ip-input" type="url" id="career-link" name="profile_link" placeholder="https://" autoComplete="url" required />
                  </div>
                </div>
                <div className="ip-field">
                  <label htmlFor="career-message">About you</label>
                  <textarea
                    className="ip-input"
                    id="career-message"
                    name="message"
                    rows={6}
                    placeholder="Your experience, what you have built, and the kind of work you are looking for"
                    required
                  />
                </div>

                {status === "error" && (
                  <p className="ip-note ip-note--error" role="alert">
                    {errorMsg}
                  </p>
                )}

                <div>
                  <button type="submit" className="ip-btn ip-btn--primary" disabled={status === "submitting"}>
                    {status === "submitting" ? "Sending..." : "Send application"}
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="ip-split-aside">
            <div className="ip-card ip-card--mist">
              <h2 className="ip-h4">What to include</h2>
              <ul className="ip-list ip-list--check ip-careers-list">
                <li>A link where we can see your work or history</li>
                <li>The technologies you are strongest in</li>
                <li>One project you are proud of and your part in it</li>
              </ul>
            </div>

            <div className="ip-careers-areas">
              <h2 className="ip-h4">Where our work is</h2>
              <ul className="ip-list ip-list--rows">
                {serviceBuckets.map((service) => (
                  <li key={service.slug}>
                    <strong>{service.title}</strong>
                    <span>{service.tagline}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="ip-careers-email">
              Prefer email? Write to <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
};
