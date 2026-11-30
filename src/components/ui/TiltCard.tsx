import { ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * A plain card surface. It used to tilt in 3D under the pointer; the name and
 * the `tilt-card` class are kept so existing pages and styles keep working.
 */
export const TiltCard = ({ children, className = "" }: TiltCardProps) => (
  <div className={`tilt-card ${className}`}>{children}</div>
);
