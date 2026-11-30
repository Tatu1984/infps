interface LogoProps {
  /** "light" sits on white; "dark" sits on the navy footer. */
  tone?: "light" | "dark";
  className?: string;
}

export const INFINITY_PATH =
  "M32 16C26.5 8.5 21 4.5 14.5 4.5a11.5 11.5 0 0 0 0 23C21 27.500 26.500 23.500 32 16c5.500-7.500 11-11.500 17.500-11.500a11.5 11.5 0 0 1 0 23C43 27.500 37.500 23.500 32 16Z";

export const LogoMark = ({ className = "" }: { className?: string }) => (
  <svg
    className={`ip-brand-mark ${className}`}
    viewBox="0 0 64 32"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d={INFINITY_PATH}
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinejoin="round"
    />
  </svg>
);

export const Logo = ({ tone = "light", className = "" }: LogoProps) => (
  <span className={`ip-brand ip-brand--${tone} ${className}`}>
    <LogoMark />
    <span className="ip-brand-word">Infinititech</span>
  </span>
);
