import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPortal } from "react-dom";
import { Logo } from "@/components/brand";
import { navItems } from "@/data/data";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let rafId: number | null = null;
    const update = () => {
      rafId = null;
      setScrolled((prev) => {
        const next = window.scrollY > 8;
        return next === prev ? prev : next;
      });
    };
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    update();
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Prevent body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  // The logo already links home, so the desktop bar skips the "Home" item.
  const desktopItems = navItems.filter((item) => item.href !== "/");

  return (
    <header className={`ip-nav ${scrolled ? "is-scrolled" : ""} ${mobileOpen ? "is-open" : ""}`}>
      <div className="ip-nav-inner">
        <Link to="/" className="ip-nav-logo" aria-label="Infinititech Partners, home">
          <Logo />
        </Link>

        <nav className="ip-nav-links" aria-label="Main">
          {desktopItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`ip-nav-link ${isActive(location.pathname, item.href) ? "is-active" : ""}`}
              aria-current={isActive(location.pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ip-nav-actions">
          <Link to="/payment" className="ip-nav-link ip-nav-pay">
            Pay Now
          </Link>
          <Link to="/contact" className="ip-btn ip-btn--primary ip-btn--sm">
            Schedule consultation
          </Link>
        </div>

        <button
          type="button"
          className="ip-nav-toggle"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="ip-mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <span />
          <span />
        </button>
      </div>

      {/* Rendered on <body>: the header's backdrop blur would otherwise trap a
          fixed-position child inside the 72px bar instead of the full screen. */}
      {mobileOpen &&
        createPortal(
        <div className="ip-mobile-menu" id="ip-mobile-menu" data-lenis-prevent>
          <nav aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`ip-mobile-link ${isActive(location.pathname, item.href) ? "is-active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ip-mobile-actions">
            <Link to="/contact" className="ip-btn ip-btn--primary" onClick={() => setMobileOpen(false)}>
              Schedule consultation
            </Link>
            <Link to="/payment" className="ip-btn ip-btn--ghost" onClick={() => setMobileOpen(false)}>
              Pay Now
            </Link>
          </div>
        </div>,
          document.body
        )}
    </header>
  );
};
