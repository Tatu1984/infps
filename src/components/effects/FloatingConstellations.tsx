interface FloatingConstellationProps {
  name: string;
  opacity?: number;
}

/**
 * Retired decorative effect. Kept as a no-op so pages that still mount it
 * don't need to change.
 */
export const FloatingConstellation = (_props: FloatingConstellationProps) => null;
