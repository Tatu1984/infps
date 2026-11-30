import { ReactNode } from "react";
import { Link } from "react-router-dom";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
}

/**
 * A link styled as a button. It used to follow the pointer; the name and the
 * `magnetic-button` classes are kept so existing pages and styles keep working.
 */
export const MagneticButton = ({
  children,
  href = "#",
  className = "",
  onClick,
}: MagneticButtonProps) => {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const isAnchor = href.startsWith("#");
  const props = { className: `magnetic-button ${className}`, onClick };
  const content = <span className="magnetic-button-inner">{children}</span>;

  if (isExternal || isAnchor) {
    return (
      <a {...props} href={href}>
        {content}
      </a>
    );
  }

  return (
    <Link {...props} to={href}>
      {content}
    </Link>
  );
};
