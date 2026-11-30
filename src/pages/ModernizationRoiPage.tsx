import { useMemo, useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { PageHeader, PageCta } from "@/components/common";
import { usePageMeta, useBreadcrumb, useJsonLd } from "@/hooks";
import "@/styles/pages/tools.css";

// Same Web3Forms inbox as the contact form; tagged with lead_source so you can
// tell calculator leads apart. The calculator itself is NOT gated — it's a
// linkable/shareable asset; the email step is optional and only sends a report.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
const BOOKING_URL =
  (import.meta.env.VITE_CALENDLY_URL as string | undefined) ||
  "https://calendly.com/sudipto-mitra-infinititechpartners/30min";

type Status = "idle" | "submitting" | "success" | "error";

type Inputs = {
  engineers: number;
  loadedCost: number;
  maintenancePct: number;
  reductionPct: number;
  cloudSpend: number;
  cloudSavingsPct: number;
  investment: number;
};

const DEFAULTS: Inputs = {
  engineers: 8,
  loadedCost: 180000,
  maintenancePct: 40,
  reductionPct: 50,
  cloudSpend: 240000,
  cloudSavingsPct: 25,
  investment: 250000,
};

const usd = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(n));

const FIELDS: {
  key: keyof Inputs;
  label: string;
  hint: string;
  min: number;
  max: number;
  step: number;
  kind: "money" | "percent" | "count";
}[] = [
  { key: "engineers", label: "Engineers on the legacy system", hint: "People maintaining or building around it", min: 1, max: 60, step: 1, kind: "count" },
  { key: "loadedCost", label: "Fully-loaded cost per engineer / yr", hint: "Salary + tax + benefits + overhead", min: 60000, max: 350000, step: 5000, kind: "money" },
  { key: "maintenancePct", label: "Time lost to maintenance & firefighting", hint: "Share of the team's time the legacy system eats", min: 0, max: 100, step: 5, kind: "percent" },
  { key: "reductionPct", label: "Expected reduction after modernizing", hint: "How much of that drag modernization removes", min: 0, max: 100, step: 5, kind: "percent" },
  { key: "cloudSpend", label: "Current annual cloud / infra spend", hint: "What the legacy stack costs to run", min: 0, max: 5000000, step: 10000, kind: "money" },
  { key: "cloudSavingsPct", label: "Expected infra savings", hint: "Right-sizing, autoscaling, fewer idle resources", min: 0, max: 80, step: 5, kind: "percent" },
  { key: "investment", label: "Estimated modernization investment", hint: "One-time cost of the project", min: 0, max: 3000000, step: 25000, kind: "money" },
];

const fmtField = (kind: string, v: number) =>
  kind === "money" ? usd(v) : kind === "percent" ? `${v}%` : `${v}`;

export const ModernizationRoiPage = () => {
  usePageMeta({
    title: "Application Modernization ROI Calculator (2026) | Infiniti Tech Partners",
    description:
      "Free application modernization ROI calculator. Estimate annual savings, payback period and 3-year ROI of modernizing a legacy system — in seconds, no signup.",
    canonical: "/resources/application-modernization-roi-calculator",
    keywords:
      "application modernization ROI, modernization ROI calculator, legacy modernization cost, technical debt cost calculator, software modernization payback period",
  });

  useBreadcrumb([
    { name: "Home", href: "/" },
    { name: "Resources", href: "/resources/application-modernization-roi-calculator" },
    { name: "Modernization ROI Calculator", href: "/resources/application-modernization-roi-calculator" },
  ]);

  // WebApplication schema — calculators earn rich results and are linkable assets.
  useJsonLd("roi-calculator-jsonld", {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Application Modernization ROI Calculator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": "https://www.infinititechpartners.com/#organization" },
    url: "https://www.infinititechpartners.com/resources/application-modernization-roi-calculator",
  });

  const [inputs, setInputs] = useState<Inputs>(DEFAULTS);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set = (key: keyof Inputs, value: number) =>
    setInputs((prev) => ({ ...prev, [key]: Number.isFinite(value) ? value : 0 }));

  const r = useMemo(() => {
    const maintenanceCostNow = inputs.engineers * inputs.loadedCost * (inputs.maintenancePct / 100);
    const annualLaborSavings = maintenanceCostNow * (inputs.reductionPct / 100);
    const annualCloudSavings = inputs.cloudSpend * (inputs.cloudSavingsPct / 100);
    const annualSavings = annualLaborSavings + annualCloudSavings;
    const paybackMonths = annualSavings > 0 ? inputs.investment / (annualSavings / 12) : Infinity;
    const threeYearSavings = annualSavings * 3;
    const threeYearNet = threeYearSavings - inputs.investment;
    const roiPct = inputs.investment > 0 ? (threeYearNet / inputs.investment) * 100 : 0;
    return {
      maintenanceCostNow,
      annualLaborSavings,
      annualCloudSavings,
      annualSavings,
      paybackMonths,
      threeYearSavings,
      threeYearNet,
      roiPct,
    };
  }, [inputs]);

  const paybackLabel =
    r.paybackMonths === Infinity
      ? "—"
      : r.paybackMonths < 1
        ? "< 1 mo"
        : `${r.paybackMonths.toFixed(1)} mo`;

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
    data.append("subject", "New lead: Modernization ROI Calculator");
    data.append("from_name", "Infiniti Tech Partners Website");
    data.append("lead_source", "Lead magnet — Modernization ROI Calculator");
    // Attach the scenario so the lead arrives with full context.
    data.append(
      "roi_scenario",
      [
        `Engineers: ${inputs.engineers}`,
        `Loaded cost/eng: ${usd(inputs.loadedCost)}`,
        `Maintenance time: ${inputs.maintenancePct}%`,
        `Expected reduction: ${inputs.reductionPct}%`,
        `Cloud spend: ${usd(inputs.cloudSpend)}`,
        `Cloud savings: ${inputs.cloudSavingsPct}%`,
        `Investment: ${usd(inputs.investment)}`,
        `→ Annual savings: ${usd(r.annualSavings)}`,
        `→ Payback: ${paybackLabel}`,
        `→ 3-yr ROI: ${Math.round(r.roiPct)}%`,
      ].join(" | ")
    );

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.(
          "event",
          "generate_lead",
          { event_category: "lead_magnet", event_label: "modernization_roi" }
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

  return (
    <div className="ip-page">
      <PageHeader
        tag="Free tool"
        title="Application modernization ROI calculator"
        lead="Estimate the annual savings, payback period and 3-year ROI of modernizing a legacy system. Move the sliders — the numbers update instantly. No signup."
      />

      <section className="ip-section ip-section--tight">
        <div className="ip-container ip-tool-roi">
          {/* Inputs */}
          <div>
            <div className="ip-tool-roi-head">
              <h2 className="ip-h3">Your scenario</h2>
              <button type="button" className="ip-tool-reset" onClick={() => setInputs(DEFAULTS)}>
                Reset to defaults
              </button>
            </div>
            <div className="ip-tool-fields">
              {FIELDS.map((f) => (
                <div key={f.key} className="ip-tool-field">
                  <div className="ip-tool-field-head">
                    <label htmlFor={f.key}>{f.label}</label>
                    <output htmlFor={f.key}>{fmtField(f.kind, inputs[f.key])}</output>
                  </div>
                  <input
                    id={f.key}
                    type="range"
                    min={f.min}
                    max={f.max}
                    step={f.step}
                    value={inputs[f.key]}
                    onChange={(e) => set(f.key, e.currentTarget.valueAsNumber)}
                    className="ip-tool-slider"
                    aria-describedby={`${f.key}-hint`}
                  />
                  <span id={`${f.key}-hint`} className="ip-field-hint">{f.hint}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="ip-tool-results" aria-live="polite">
            <p className="ip-tool-results-label">Estimated annual savings</p>
            <p className="ip-tool-results-value">{usd(r.annualSavings)}</p>
            <dl className="ip-tool-results-stats">
              <div>
                <dt>Payback period</dt>
                <dd>{paybackLabel}</dd>
              </div>
              <div>
                <dt>3-year ROI</dt>
                <dd>{Math.round(r.roiPct)}%</dd>
              </div>
              <div>
                <dt>3-year net gain</dt>
                <dd>{usd(r.threeYearNet)}</dd>
              </div>
            </dl>
            <ul className="ip-tool-breakdown">
              <li><span>Maintenance drag today</span><span>{usd(r.maintenanceCostNow)}/yr</span></li>
              <li><span>Engineering time reclaimed</span><span>{usd(r.annualLaborSavings)}/yr</span></li>
              <li><span>Infrastructure savings</span><span>{usd(r.annualCloudSavings)}/yr</span></li>
              <li><span>3-year cumulative savings</span><span>{usd(r.threeYearSavings)}</span></li>
            </ul>
            <p className="ip-tool-disclaimer">
              Directional estimate based on your inputs — not a quote. The biggest
              variable is how much maintenance drag the modernization actually removes;
              we pressure-test that with you before any number goes in a business case.
            </p>
          </div>
        </div>
      </section>

      {/* Optional lead capture — emails the breakdown, never blocks the tool */}
      <section className="ip-section ip-section--tight ip-section--mist">
        <div className="ip-container ip-split">
          <div>
            <h2 className="ip-h3">What actually drives modernization ROI</h2>
            <ul className="ip-list ip-list--rows ip-tool-inside">
              <li>Reclaimed engineering time is usually the biggest lever — far bigger than infra savings. Most legacy drag is people, not servers.</li>
              <li>Modernization rarely needs a big-bang rewrite. The lower-risk path is incremental — see our guide to the <Link className="ip-tool-inline-link" to="/insights/monolith-to-microservices-migration">strangler-pattern migration</Link>.</li>
              <li>Infra savings compound when you right-size as you go — the levers in our <Link className="ip-tool-inline-link" to="/insights/aws-cost-optimization-saas">AWS cost optimization</Link> playbook.</li>
              <li>Payback under ~18 months usually clears a CFO's bar; this tool shows where your scenario lands.</li>
            </ul>
          </div>

          <aside className="ip-split-aside">
            <div className="ip-card ip-tool-formcard">
              {status === "success" ? (
                <div className="ip-note ip-note--ok" role="status">
                  <strong>On its way.</strong> We've got your scenario and will send a detailed
                  breakdown — usually within one business day.
                </div>
              ) : (
                <>
                  <h2 className="ip-h4">Email me the full breakdown</h2>
                  <form className="ip-form" onSubmit={handleSubmit}>
                    <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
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
                    {status === "error" && <p className="ip-note ip-note--error" role="alert">{errorMsg}</p>}
                    <button type="submit" className="ip-btn ip-btn--primary" disabled={status === "submitting"}>
                      {status === "submitting" ? "Sending..." : "Send me the breakdown"}
                    </button>
                    <p className="ip-field-hint">
                      We'll send your scenario plus a short, engineer-written breakdown. No spam; unsubscribe anytime.
                    </p>
                  </form>
                </>
              )}
            </div>
          </aside>
        </div>
      </section>

      <PageCta
        title="Want a real number for your system?"
        text="We'll assess your legacy stack and put a defensible business case behind it. Talk to a senior engineer."
        action="Book a 30-min call"
        href={BOOKING_URL}
      />
    </div>
  );
};
