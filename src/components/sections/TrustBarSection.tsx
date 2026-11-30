import { useEffect, useRef, useState } from "react";
import { trustMetrics, industries } from "@/data/services-restructured";

const COUNT_MS = 1400;

/**
 * Counts a figure such as "50+", "99.9%" or "4" up from zero the first time
 * it is seen. The final text is always the exact string from the data.
 */
const CountUp = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    const el = ref.current;
    if (
      !match ||
      !el ||
      !("IntersectionObserver" in window) ||
      typeof window.matchMedia !== "function" ||
      navigator.webdriver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const target = parseFloat(match[1]);
    const decimals = (match[1].split(".")[1] ?? "").length;
    const suffix = match[2];
    let frame: number | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / COUNT_MS, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          setText(progress < 1 ? `${(target * eased).toFixed(decimals)}${suffix}` : value);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} aria-label={value}>
      {text}
    </span>
  );
};

export const TrustBarSection = () => (
  <section className="ip-trust" aria-label="Track record">
    <div className="ip-container">
      <dl className="ip-trust-metrics">
        {trustMetrics.map((metric) => (
          <div key={metric.label} className="ip-trust-metric">
            <dt>{metric.label}</dt>
            <dd>
              <CountUp value={metric.value} />
            </dd>
          </div>
        ))}
      </dl>

      <p className="ip-trust-industries">
        <span>Industries we work in</span>
        {industries.join(", ")}
      </p>
    </div>
  </section>
);
