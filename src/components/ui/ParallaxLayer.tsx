import { ReactNode } from "react";

interface ParallaxLayerProps {
  children: ReactNode;
  /** Kept for API compatibility; the layer no longer moves on scroll. */
  speed?: number;
  className?: string;
}

export const ParallaxLayer = ({ children, className = "" }: ParallaxLayerProps) => (
  <div className={`parallax-layer ${className}`}>{children}</div>
);
