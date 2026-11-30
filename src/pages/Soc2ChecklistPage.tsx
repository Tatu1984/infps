import { useState, FormEvent } from "react";
import { PageHeader, PageCta } from "@/components/common";
import { usePageMeta, useBreadcrumb } from "@/hooks";
import "@/styles/pages/tools.css";

// Reuses the same Web3Forms inbox as the contact form; submissions are tagged
// with lead_source so you can tell magnet leads from contact-form leads.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
const BOOKING_URL =
  (import.meta.env.VITE_CALENDLY_URL as string | undefined) ||
  "https://calendly.com/sudipto-mitra-infinititechpartners/30min";

type Status = "idle" | "submitting" | "success" | "error";

// The actual deliverable. Kept here so the page is the single source of truth
// and can later be exported to a PDF without a second copy drifting.
const CHECKLIST: { heading: string; items: string[] }[] = [
  {
    heading: "1. Scope & Trust Service Criteria",
    items: [
      "Confirm which systems are in scope: production, build/CI, deploy, observability, and the data they touch.",
      "Classify your data (public / internal / confidential / customer PII) and document where each lives.",
      "Claim Security (Common Criteria) at minimum; add Confidentiality and Availability only if buyers demand them.",
      "Write a one-page system description — auditors need it and most teams underestimate it.",
    ],
  },
  {
    heading: "2. Access & Identity",
    items: [
      "Enforce SSO with MFA across every production and admin system — no shared logins.",
      "Implement role-based access; document who can reach production and why.",
      "Automate onboarding/offboarding so access is granted and revoked from one source of truth.",
      "Run access reviews on a defined cadence (quarterly minimum) with sign-off captured as evidence.",
    ],
  },
  {
    heading: "3. Change Management",
    items: [
      "Require pull-request review before merge to main; no direct pushes to production branches.",
      "Gate deploys behind CI checks (tests, lint, security scan).",
      "Keep an auditable trail linking each production change to a ticket and an approver.",
    ],
  },
  {
    heading: "4. Infrastructure & Data Protection",
    items: [
      "Manage secrets in a vault (not env files in the repo); rotate on a schedule.",
      "Encrypt data at rest and in transit; document the cipher suites and key management.",
      "Centralize logs with tamper-evident retention (typically 12 months).",
      "Run vulnerability scanning on dependencies and infrastructure; track remediation SLAs.",
      "Test backup restores — a backup you have never restored is not a control.",
    ],
  },
  {
    heading: "5. Vendor & Risk Management",
    items: [
      "Maintain a current sub-processor inventory with a DPA on file for each.",
      "Run an annual risk assessment and document the treatment decisions.",
      "Define an incident response plan and actually run a tabletop exercise against it.",
    ],
  },
  {
    heading: "6. Policies & Evidence",
    items: [
      "Write the policy set last — after the controls exist — so policies describe reality.",
      "Automate evidence collection (access reviews, scans, restore tests) into immutable storage.",
      "Run a dry-run audit against your own controls and remediate gaps before the auditor arrives.",
      "Optimize for Type I first (point-in-time) to clear procurement; earn Type II evidence over the following 3–12 months.",
    ],
  },
];

export const Soc2ChecklistPage = () => {
  usePageMeta({
    title: "Free SOC 2 Readiness Checklist (2026) | Infiniti Tech Partners",
    description:
      "A 30-point, engineering-led SOC 2 readiness checklist for growth-stage SaaS. Scope, access, change management, evidence — the controls auditors actually test.",
    canonical: "/resources/soc-2-readiness-checklist",
    keywords:
      "SOC 2 readiness checklist, SOC 2 checklist, SOC 2 controls list, SOC 2 for SaaS, SOC 2 Type I requirements, SOC 2 compliance checklist 2026",
  });

  useBreadcrumb([
    { name: "Home", href: "/" },
    { name: "Resources", href: "/resources/soc-2-readiness-checklist" },
    { name: "SOC 2 Readiness Checklist", href: "/resources/soc-2-readiness-checklist" },
  ]);

  const [status, setStatus] = useState<Status>("idle");
  const [unlocked, setUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;

    if (!WEB3FORMS_KEY) {
      setStatus("error");
      setErrorMsg("Form isn't configured yet. Set VITE_WEB3FORMS_KEY in your environment.");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");
    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", "New lead: SOC 2 Readiness Checklist download");
    data.append("from_name", "Infiniti Tech Partners Website");
    data.append("lead_source", "Lead magnet — SOC 2 Readiness Checklist");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        setUnlocked(true);
        (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.(
          "event",
          "generate_lead",
          { event_category: "lead_magnet", event_label: "soc2_checklist" }
        );
      } else {
        setStatus("error");
        setErrorMsg(json.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  const totalItems = CHECKLIST.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="ip-page">
      <PageHeader
        tag="Free resource"
        title="SOC 2 readiness checklist"
        lead="The 30-point checklist our engineers use to take growth-stage SaaS companies from zero controls to a SOC 2 Type I attestation — without buying a compliance platform first."
      />

      {!unlocked ? (
        <section className="ip-section ip-section--tight">
          <div className="ip-container ip-split">
            <div>
              <h2 className="ip-h3">What's inside</h2>
              <ul className="ip-list ip-list--check ip-list--rows ip-tool-inside">
                <li>Every control auditors actually test, grouped into 6 work areas.</li>
                <li>The Type I vs Type II decision — and which one clears procurement fastest.</li>
                <li>The mistakes that stall most teams (and how to avoid buying tooling too early).</li>
                <li>A format you can print or save as a PDF and work through with your team.</li>
              </ul>
              <p className="ip-tool-text">
                Built by engineers who run SOC 2 as a 90-day engagement. Drop your
                email and the full checklist unlocks instantly on this page.
              </p>

              <h3 className="ip-h4 ip-tool-areas-title">The 6 work areas</h3>
              <ol className="ip-tool-areas">
                {CHECKLIST.map((group) => (
                  <li key={group.heading}>
                    <span>{group.heading.replace(/^\d+\.\s*/, "")}</span>
                    <span className="ip-muted">{group.items.length} checks</span>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="ip-split-aside">
              <div className="ip-card ip-tool-formcard">
                <h2 className="ip-h4">Get the checklist</h2>
                <form className="ip-form" onSubmit={handleSubmit}>
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    style={{ display: "none" }}
                    aria-hidden="true"
                  />
                  <div className="ip-field">
                    <label htmlFor="name">Name</label>
                    <input className="ip-input" type="text" id="name" name="name" placeholder="Your name" required />
                  </div>
                  <div className="ip-field">
                    <label htmlFor="email">Work email</label>
                    <input className="ip-input" type="email" id="email" name="email" placeholder="you@company.com" required />
                  </div>
                  <div className="ip-field">
                    <label htmlFor="company">Company</label>
                    <input className="ip-input" type="text" id="company" name="company" placeholder="Company name" />
                  </div>
                  {status === "error" && (
                    <p className="ip-note ip-note--error" role="alert">{errorMsg}</p>
                  )}
                  <button
                    type="submit"
                    className="ip-btn ip-btn--primary"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? "Unlocking..." : "Unlock the checklist"}
                  </button>
                  <p className="ip-field-hint">
                    No spam. We'll email you the checklist and occasionally share
                    engineering playbooks. Unsubscribe anytime.
                  </p>
                </form>
              </div>
            </aside>
          </div>
        </section>
      ) : (
        <section className="ip-section ip-section--tight">
          <div className="ip-container">
            <div className="ip-tool-unlocked">
              <div className="ip-note ip-note--ok" role="status">
                <strong>Unlocked — here's your checklist.</strong> We've also noted your details.
                Use the button to print it or save it as a PDF.
              </div>
              <button type="button" className="ip-btn ip-btn--ghost" onClick={() => window.print()}>
                Print or save as PDF
              </button>
            </div>

            <article className="ip-tool-checklist">
              <p className="ip-muted">{totalItems} checks across {CHECKLIST.length} work areas</p>
              {CHECKLIST.map((group) => (
                <section key={group.heading} className="ip-tool-group">
                  <h2 className="ip-h3">{group.heading}</h2>
                  <ul className="ip-tool-checks">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </article>
          </div>
        </section>
      )}

      <PageCta
        title="Want this done, not just documented?"
        text="We run SOC 2 Type I as a 90-day engineering engagement. Talk to a senior engineer."
        action="Book a 30-min call"
        href={BOOKING_URL}
      />
    </div>
  );
};
