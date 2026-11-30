import { useMemo, useState } from "react";
import {
  PayPalButtons,
  PayPalScriptProvider,
  type ReactPayPalScriptOptions,
} from "@paypal/react-paypal-js";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/common";
import { CalendlyEmbed, type CalendlyBooking } from "@/components/ui";
import { useUserCountry } from "@/hooks";
import {
  CONSULTATION_DURATION_LABEL,
  CONSULTATION_FEE,
  contactInfo,
  products,
} from "@/data/data";
import "@/styles/pages/payment.css";

const DEFAULT_CURRENCY = "USD";
const CUSTOM_VALUE = "__custom__";
const FIXED_AMOUNT = CONSULTATION_FEE.toFixed(2);

const BANK_DETAILS = {
  beneficiary: "Infinititech Partners",
  bankName: "[Bank Name]",
  accountNumber: "[Account Number]",
  routingNumber: "[Routing / Sort Code]",
  swift: "[SWIFT / BIC]",
};

interface ConsultationDetails {
  type: "product" | "custom";
  productSlug?: string;
  productName?: string;
  brief: string;
  amount: string;
}

export const PaymentPage = () => {
  const [productSlug, setProductSlug] = useState<string>(products[0]?.slug ?? CUSTOM_VALUE);
  const [brief, setBrief] = useState("");
  const [booking, setBooking] = useState<CalendlyBooking | null>(null);
  const [status, setStatus] = useState<
    | { kind: "idle" }
    | { kind: "submitting"; message: string }
    | { kind: "success"; message: string }
    | { kind: "warning"; message: string }
    | { kind: "error"; message: string }
  >({ kind: "idle" });

  const { country, ip, status: geoStatus, isPayNowAllowed } = useUserCountry();

  const paypalClientId = import.meta.env.VITE_PAYPAL_CLIENT_ID as string | undefined;
  const calendlyUrl = import.meta.env.VITE_CALENDLY_URL as string | undefined;

  const paypalOptions = useMemo<ReactPayPalScriptOptions>(
    () => ({
      clientId: paypalClientId || "test",
      currency: DEFAULT_CURRENCY,
      intent: "capture",
      components: "buttons",
    }),
    [paypalClientId]
  );

  const isCustom = productSlug === CUSTOM_VALUE;
  const selectedProduct = isCustom ? null : products.find((p) => p.slug === productSlug) ?? null;

  const briefValid = isCustom ? brief.trim().length >= 10 : true;
  const stepOneComplete = briefValid;
  const stepTwoComplete = booking !== null;

  const consultationLabel = isCustom
    ? "Custom consultation"
    : `Consultation: ${selectedProduct?.name ?? ""}`;

  const buildDetails = (): ConsultationDetails => ({
    type: isCustom ? "custom" : "product",
    productSlug: isCustom ? undefined : selectedProduct?.slug,
    productName: isCustom ? undefined : selectedProduct?.name,
    brief: brief.trim(),
    amount: FIXED_AMOUNT,
  });

  const sendInvoice = async (orderID: string, paypalDetails: PayPalCaptureLike) => {
    setStatus({ kind: "submitting", message: "Payment received. Sending invoice..." });
    const payerEmail = paypalDetails?.payer?.email_address ?? "";
    const givenName = paypalDetails?.payer?.name?.given_name ?? "";
    const surname = paypalDetails?.payer?.name?.surname ?? "";
    const payerName = `${givenName} ${surname}`.trim();
    try {
      const res = await fetch("/api/send-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderID,
          currency: DEFAULT_CURRENCY,
          paypalDetails,
          calendly: booking,
          consultation: {
            ...buildDetails(),
            payerEmail,
            payerName,
          },
        }),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || `Server returned ${res.status}`);
      }
      const json = (await res.json()) as { invoiceNumber?: string };
      setStatus({
        kind: "success",
        message: `Payment received and invoice ${json.invoiceNumber ?? ""} emailed to ${payerEmail || "you"}.`.trim(),
      });
    } catch {
      setStatus({
        kind: "warning",
        message: `Payment captured (PayPal txn ${orderID}), but the invoice email failed to send. We'll follow up manually${payerEmail ? ` at ${payerEmail}` : ""}.`,
      });
    }
  };

  return (
    <div className="ip-page ip-pay">
      <PageHeader
        tag="Payment"
        title="Book a consultation"
        lead={`${CONSULTATION_DURATION_LABEL} consultation, USD ${CONSULTATION_FEE}. Pick a topic, schedule a slot, then pay to confirm.`}
      />

      <section className="ip-section ip-section--tight">
        <div className="ip-container ip-split">
          <div>
            <ol className="ip-pay-steps">
              <Step number={1} title="Tell us what you'd like to discuss" done={stepOneComplete}>
                <div className="ip-form">
                  <div className="ip-field">
                    <label htmlFor="consultation-type">Topic</label>
                    <select
                      id="consultation-type"
                      className="ip-input ip-pay-select"
                      value={productSlug}
                      onChange={(e) => setProductSlug(e.target.value)}
                    >
                      {products.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.name} — {p.tagline}
                        </option>
                      ))}
                      <option value={CUSTOM_VALUE}>Custom consultation</option>
                    </select>
                  </div>

                  <div className="ip-field">
                    <label htmlFor="brief">
                      Brief {isCustom ? "(required, min 10 chars)" : "(optional)"}
                    </label>
                    <textarea
                      id="brief"
                      className="ip-input"
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder={
                        isCustom
                          ? "Describe what you'd like to build, current stack, timeline, budget, anything else useful."
                          : `Anything specific you'd like to cover about ${selectedProduct?.name ?? "this product"}? (optional)`
                      }
                    />
                    {isCustom && !briefValid && (
                      <span className="ip-pay-hint ip-pay-hint--error">
                        Please add at least 10 characters describing your requirement.
                      </span>
                    )}
                  </div>
                </div>
              </Step>

              <Step
                number={2}
                title="Pick a slot"
                done={stepTwoComplete}
                disabled={!stepOneComplete}
              >
                {!stepOneComplete && (
                  <p className="ip-pay-hint">Complete step 1 to schedule.</p>
                )}
                {stepOneComplete && !calendlyUrl && (
                  <p className="ip-note ip-note--error">
                    Calendly URL is not configured. Set <code>VITE_CALENDLY_URL</code> in
                    your environment (e.g. <code>https://calendly.com/your-handle/consultation</code>)
                    to enable scheduling.
                  </p>
                )}
                {stepOneComplete && calendlyUrl && !booking && (
                  <div className="ip-pay-calendly">
                    <CalendlyEmbed
                      url={calendlyUrl}
                      height={680}
                      onBooked={(b) => setBooking(b)}
                    />
                  </div>
                )}
                {booking && (
                  <div className="ip-note ip-note--ok ip-pay-booked">
                    <span>
                      Slot reserved. You'll get a Calendly confirmation email shortly. Now
                      complete payment to confirm the booking.
                    </span>
                    <button type="button" className="ip-pay-textbtn" onClick={() => setBooking(null)}>
                      Reschedule
                    </button>
                  </div>
                )}
              </Step>

              <Step
                number={3}
                title={`Pay USD ${CONSULTATION_FEE} to confirm`}
                done={status.kind === "success"}
                disabled={!stepTwoComplete}
              >
                {!stepTwoComplete && (
                  <p className="ip-pay-hint">Schedule a slot in step 2 to enable payment.</p>
                )}

                {stepTwoComplete && (
                  <>
                    <div className="ip-pay-amount">
                      <span className="ip-pay-amount-label">Amount due</span>
                      <span className="ip-pay-amount-value">
                        USD {CONSULTATION_FEE.toFixed(2)}
                      </span>
                      <span className="ip-pay-amount-meta">
                        {CONSULTATION_DURATION_LABEL}, {consultationLabel}
                      </span>
                    </div>

                    {!paypalClientId && (
                      <p className="ip-pay-hint">
                        PayPal is running in sandbox/test mode. Set
                        <code> VITE_PAYPAL_CLIENT_ID </code>
                        in your <code>.env</code> to enable live payments.
                      </p>
                    )}

                    <div className="ip-pay-methods">
                      <h3 className="ip-h4">Pay with PayPal</h3>
                      <PayPalScriptProvider options={paypalOptions}>
                        <PayPalButtons
                          style={{ layout: "vertical", color: "blue", shape: "rect" }}
                          disabled={status.kind === "submitting"}
                          forceReRender={[productSlug, isCustom, booking?.eventUri ?? ""]}
                          createOrder={(_data, actions) =>
                            actions.order.create({
                              intent: "CAPTURE",
                              purchase_units: [
                                {
                                  amount: {
                                    value: FIXED_AMOUNT,
                                    currency_code: DEFAULT_CURRENCY,
                                  },
                                  description: consultationLabel.slice(0, 127),
                                  custom_id: isCustom ? "custom" : selectedProduct?.slug,
                                },
                              ],
                            })
                          }
                          onApprove={async (_data, actions) => {
                            const details = (await actions.order?.capture()) as
                              | PayPalCaptureLike
                              | undefined;
                            const txId = details?.id || "unknown";
                            await sendInvoice(txId, details ?? {});
                          }}
                          onError={() =>
                            setStatus({
                              kind: "error",
                              message:
                                "PayPal could not complete the payment. Please try again or contact us.",
                            })
                          }
                          onCancel={() => setStatus({ kind: "idle" })}
                        />
                      </PayPalScriptProvider>

                      {geoStatus === "ready" && isPayNowAllowed && (
                        <PayNowSection
                          consultation={consultationLabel}
                          eventUri={booking?.eventUri ?? ""}
                        />
                      )}
                      {geoStatus === "loading" && (
                        <p className="ip-pay-hint">
                          Detecting region for additional options...
                        </p>
                      )}
                      {geoStatus === "error" && (
                        <p className="ip-pay-hint">
                          Could not detect your region. If you are in the US or UK and would
                          like to pay by bank transfer, contact us at{" "}
                          <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>.
                        </p>
                      )}
                    </div>
                  </>
                )}
              </Step>
            </ol>

            {status.kind === "submitting" && (
              <div className="ip-note ip-pay-status" role="status">{status.message}</div>
            )}
            {status.kind === "success" && (
              <div className="ip-note ip-note--ok ip-pay-status" role="status">{status.message}</div>
            )}
            {status.kind === "warning" && (
              <div className="ip-note ip-pay-status ip-pay-status--warning" role="alert">{status.message}</div>
            )}
            {status.kind === "error" && (
              <div className="ip-note ip-note--error ip-pay-status" role="alert">{status.message}</div>
            )}
          </div>

          <aside className="ip-split-aside ip-pay-aside">
            <div className="ip-card ip-card--mist">
              <h2 className="ip-h4">What you get</h2>
              <ul className="ip-list ip-list--check ip-pay-gets">
                <li>A {CONSULTATION_DURATION_LABEL} discovery / scoping call with our team.</li>
                <li>A written summary and a recommended next-step proposal.</li>
                <li>The fee is credited toward the engagement if we proceed together.</li>
              </ul>
            </div>

            <div>
              <h2 className="ip-h4">Payment FAQ</h2>
              <dl className="ip-pay-faq">
                <div>
                  <dt>Why book before paying?</dt>
                  <dd>
                    Scheduling first makes sure we have a time that works for you. Payment
                    confirms the booking — if we can't honor the slot, we refund in full.
                  </dd>
                </div>
                <div>
                  <dt>What does the invoice look like?</dt>
                  <dd>
                    A branded PDF invoice from Infinititech Partners is emailed to the address
                    PayPal has on file, immediately after payment.
                  </dd>
                </div>
                <div>
                  <dt>Refund policy</dt>
                  <dd>
                    Refunds are governed by our <Link to="/refund-policy">Refund Policy</Link>.
                  </dd>
                </div>
              </dl>
              {geoStatus === "ready" && (country || ip) && (
                <p className="ip-pay-region">
                  Detected region: <strong>{country ?? "—"}</strong>
                  {ip && (
                    <>
                      {", "}IP: <code>{ip}</code>
                    </>
                  )}
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

interface PayPalCaptureLike {
  id?: string;
  payer?: {
    email_address?: string;
    name?: { given_name?: string; surname?: string };
  };
}

interface StepProps {
  number: number;
  title: string;
  done?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}

const Step = ({ number, title, done, disabled, children }: StepProps) => (
  <li
    className={`ip-pay-step${done ? " is-done" : ""}${disabled ? " is-disabled" : ""}`}
    aria-disabled={disabled || undefined}
  >
    <span className="ip-pay-step-num" aria-hidden="true">
      {done ? <Check size={16} strokeWidth={3} /> : number}
    </span>
    <div className="ip-pay-step-main">
      <h2 className="ip-h4">
        <span className="ip-pay-sr">Step {number}{done ? " (done)" : ""}: </span>
        {title}
      </h2>
      <div className="ip-pay-step-body">{children}</div>
    </div>
  </li>
);

interface PayNowSectionProps {
  consultation: string;
  eventUri: string;
}

const PayNowSection = ({ consultation, eventUri }: PayNowSectionProps) => {
  const [copied, setCopied] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  const copy = (label: string, value: string) => {
    navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopied(label);
        window.setTimeout(() => setCopied(null), 1500);
      })
      .catch(() => {
        // clipboard may be unavailable; ignore
      });
  };

  const reference = `${consultation}${eventUri ? ` • ${eventUri.split("/").pop()}` : ""}`;

  return (
    <div className="ip-pay-bank">
      <button
        type="button"
        className="ip-pay-bank-toggle"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        <span>Pay Now — Bank Transfer (US / UK)</span>
        <span aria-hidden="true">{expanded ? "−" : "+"}</span>
      </button>

      {!expanded ? null : (
        <div className="ip-pay-bank-body">
          <p className="ip-pay-hint">
            Send USD {CONSULTATION_FEE.toFixed(2)} via your bank using the details below, then
            email us the remittance advice and we'll confirm the booking and email your invoice
            within 1 business day.
          </p>
          <dl className="ip-pay-bank-details">
            {(
              [
                ["Beneficiary", BANK_DETAILS.beneficiary],
                ["Bank", BANK_DETAILS.bankName],
                ["Account Number", BANK_DETAILS.accountNumber],
                ["Routing / Sort Code", BANK_DETAILS.routingNumber],
                ["SWIFT / BIC", BANK_DETAILS.swift],
                ["Payment Reference", reference],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <span>{value}</span>
                  <button
                    type="button"
                    className="ip-pay-textbtn"
                    onClick={() => copy(label, value)}
                    aria-label={`Copy ${label}`}
                  >
                    {copied === label ? "Copied" : "Copy"}
                  </button>
                </dd>
              </div>
            ))}
          </dl>
          <p className="ip-pay-hint">
            Once your transfer is initiated, email{" "}
            <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a> with the reference
            and amount so we can match it to your booking and send the invoice.
          </p>
        </div>
      )}
    </div>
  );
};
