import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, CheckCircle2, Loader2 } from "lucide-react";
import "@/styles/pages/products.css";

interface DemoAccessModalProps {
  open: boolean;
  onClose: () => void;
  productName: string;
  productSlug: string;
  demoUrl?: string;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  countryCode: string;
  mobile: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  mobile?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Local part only (country code is selected separately). Allow digits, spaces, dashes, parens.
const MOBILE_LOCAL_RE = /^[0-9][0-9\s\-()]{4,18}[0-9]$/;

// Curated list — common ITU dial codes. Sorted alphabetically by country name,
// with US, India, UK pinned to the top for quick access.
const COUNTRY_CODES: { code: string; name: string; flag: string }[] = [
  { code: "+1", name: "United States", flag: "🇺🇸" },
  { code: "+91", name: "India", flag: "🇮🇳" },
  { code: "+44", name: "United Kingdom", flag: "🇬🇧" },
  { code: "+61", name: "Australia", flag: "🇦🇺" },
  { code: "+880", name: "Bangladesh", flag: "🇧🇩" },
  { code: "+32", name: "Belgium", flag: "🇧🇪" },
  { code: "+55", name: "Brazil", flag: "🇧🇷" },
  { code: "+1", name: "Canada", flag: "🇨🇦" },
  { code: "+86", name: "China", flag: "🇨🇳" },
  { code: "+57", name: "Colombia", flag: "🇨🇴" },
  { code: "+45", name: "Denmark", flag: "🇩🇰" },
  { code: "+20", name: "Egypt", flag: "🇪🇬" },
  { code: "+358", name: "Finland", flag: "🇫🇮" },
  { code: "+33", name: "France", flag: "🇫🇷" },
  { code: "+49", name: "Germany", flag: "🇩🇪" },
  { code: "+30", name: "Greece", flag: "🇬🇷" },
  { code: "+852", name: "Hong Kong", flag: "🇭🇰" },
  { code: "+36", name: "Hungary", flag: "🇭🇺" },
  { code: "+62", name: "Indonesia", flag: "🇮🇩" },
  { code: "+98", name: "Iran", flag: "🇮🇷" },
  { code: "+353", name: "Ireland", flag: "🇮🇪" },
  { code: "+972", name: "Israel", flag: "🇮🇱" },
  { code: "+39", name: "Italy", flag: "🇮🇹" },
  { code: "+81", name: "Japan", flag: "🇯🇵" },
  { code: "+254", name: "Kenya", flag: "🇰🇪" },
  { code: "+60", name: "Malaysia", flag: "🇲🇾" },
  { code: "+52", name: "Mexico", flag: "🇲🇽" },
  { code: "+31", name: "Netherlands", flag: "🇳🇱" },
  { code: "+64", name: "New Zealand", flag: "🇳🇿" },
  { code: "+234", name: "Nigeria", flag: "🇳🇬" },
  { code: "+47", name: "Norway", flag: "🇳🇴" },
  { code: "+92", name: "Pakistan", flag: "🇵🇰" },
  { code: "+63", name: "Philippines", flag: "🇵🇭" },
  { code: "+48", name: "Poland", flag: "🇵🇱" },
  { code: "+351", name: "Portugal", flag: "🇵🇹" },
  { code: "+974", name: "Qatar", flag: "🇶🇦" },
  { code: "+7", name: "Russia", flag: "🇷🇺" },
  { code: "+966", name: "Saudi Arabia", flag: "🇸🇦" },
  { code: "+65", name: "Singapore", flag: "🇸🇬" },
  { code: "+27", name: "South Africa", flag: "🇿🇦" },
  { code: "+82", name: "South Korea", flag: "🇰🇷" },
  { code: "+34", name: "Spain", flag: "🇪🇸" },
  { code: "+94", name: "Sri Lanka", flag: "🇱🇰" },
  { code: "+46", name: "Sweden", flag: "🇸🇪" },
  { code: "+41", name: "Switzerland", flag: "🇨🇭" },
  { code: "+886", name: "Taiwan", flag: "🇹🇼" },
  { code: "+66", name: "Thailand", flag: "🇹🇭" },
  { code: "+90", name: "Turkey", flag: "🇹🇷" },
  { code: "+971", name: "UAE", flag: "🇦🇪" },
  { code: "+380", name: "Ukraine", flag: "🇺🇦" },
  { code: "+84", name: "Vietnam", flag: "🇻🇳" },
];

const initialForm: FormState = {
  name: "",
  email: "",
  company: "",
  countryCode: "+1",
  mobile: "",
};

export const DemoAccessModal = ({
  open,
  onClose,
  productName,
  productSlug,
  demoUrl,
}: DemoAccessModalProps) => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const firstFieldRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    const t = window.setTimeout(() => firstFieldRef.current?.focus(), 50);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setForm(initialForm);
      setErrors({});
      setSubmitError(null);
      setSubmitted(false);
      setSubmitting(false);
    }
  }, [open]);

  if (!open) return null;
  if (typeof document === "undefined") return null;

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name";
    if (!EMAIL_RE.test(form.email.trim())) next.email = "Please enter a valid email";
    if (!MOBILE_LOCAL_RE.test(form.mobile.trim()))
      next.mobile = "Please enter a valid mobile number";
    return next;
  };

  const handleChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field as keyof FieldErrors]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/demo-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim() || null,
          mobile: `${form.countryCode} ${form.mobile.trim()}`,
          countryCode: form.countryCode,
          productName,
          productSlug,
          demoUrl: demoUrl || null,
        }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="ip-prod-modal-backdrop"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-access-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="ip-prod-modal-scroll"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="ip-prod-modal">
          <button
            type="button"
            className="ip-prod-modal-close"
            aria-label="Close"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>

          {!submitted ? (
            <>
              <div className="ip-prod-modal-head">
                <p className="ip-label">Demo access</p>
                <h2 id="demo-access-title">Request access to {productName}</h2>
                <p>
                  Share a few details and our team will email you a private demo
                  link shortly.
                </p>
              </div>

              <form className="ip-form" onSubmit={handleSubmit} noValidate>
                <div className="ip-field">
                  <label htmlFor="da-name">Full name</label>
                  <input
                    id="da-name"
                    ref={firstFieldRef}
                    className="ip-input"
                    type="text"
                    value={form.name}
                    onChange={handleChange("name")}
                    placeholder="Jane Doe"
                    autoComplete="name"
                    required
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "da-name-error" : undefined}
                  />
                  {errors.name && (
                    <span id="da-name-error" className="ip-prod-modal-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="ip-field">
                  <label htmlFor="da-email">Email</label>
                  <input
                    id="da-email"
                    className="ip-input"
                    type="email"
                    value={form.email}
                    onChange={handleChange("email")}
                    placeholder="you@company.com"
                    autoComplete="email"
                    required
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "da-email-error" : undefined}
                  />
                  {errors.email && (
                    <span id="da-email-error" className="ip-prod-modal-error">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="ip-field">
                  <label htmlFor="da-company">
                    Company <span className="ip-prod-modal-opt">(optional)</span>
                  </label>
                  <input
                    id="da-company"
                    className="ip-input"
                    type="text"
                    value={form.company}
                    onChange={handleChange("company")}
                    placeholder="Acme Inc."
                    autoComplete="organization"
                  />
                </div>

                <div className="ip-field">
                  <label htmlFor="da-mobile">Mobile number</label>
                  <div className="ip-prod-modal-phone">
                    <select
                      className="ip-input"
                      aria-label="Country code"
                      value={form.countryCode}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          countryCode: e.target.value,
                        }))
                      }
                    >
                      {COUNTRY_CODES.map((c, i) => (
                        <option key={`${c.code}-${c.name}-${i}`} value={c.code}>
                          {c.name} ({c.code})
                        </option>
                      ))}
                    </select>
                    <input
                      id="da-mobile"
                      className="ip-input"
                      type="tel"
                      inputMode="tel"
                      value={form.mobile}
                      onChange={handleChange("mobile")}
                      placeholder="555 123 4567"
                      autoComplete="tel-national"
                      required
                      aria-invalid={!!errors.mobile}
                      aria-describedby={errors.mobile ? "da-mobile-error" : undefined}
                    />
                  </div>
                  {errors.mobile && (
                    <span id="da-mobile-error" className="ip-prod-modal-error">
                      {errors.mobile}
                    </span>
                  )}
                </div>

                {submitError && (
                  <div className="ip-note ip-note--error" role="alert">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  className="ip-btn ip-btn--primary"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <Loader2 size={18} className="ip-prod-spin" aria-hidden="true" />
                      Submitting…
                    </>
                  ) : (
                    "Request demo access"
                  )}
                </button>

                <p className="ip-field-hint">
                  We respect your privacy. Your details are only used to grant
                  demo access.
                </p>
              </form>
            </>
          ) : (
            <div className="ip-prod-modal-done">
              <CheckCircle2 size={40} aria-hidden="true" />
              <h2 id="demo-access-title">Request received</h2>
              <p>
                Thanks, <strong>{form.name.split(" ")[0]}</strong>. We'll email
                demo access for <strong>{productName}</strong> to{" "}
                <strong>{form.email}</strong> shortly.
              </p>
              <button type="button" className="ip-btn ip-btn--primary" onClick={onClose}>
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
