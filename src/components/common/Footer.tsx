import { Link } from "react-router-dom";
import { Logo } from "@/components/brand";
import { footerLinks, contactInfo, socialLinks } from "@/data/data";
import { locations } from "@/data/locations";

export const Footer = () => {
  const phoneHref = `tel:${contactInfo.phone.replace(/\s/g, "")}`;

  return (
    <footer className="ip-footer">
      <div className="ip-container">
        <div className="ip-footer-top">
          <div className="ip-footer-brand">
            <Link to="/" aria-label="Infinititech Partners, home">
              <Logo tone="dark" />
            </Link>
            <p>
              Enterprise technology consulting for growth-stage companies.
              Software, cloud, security and AI, delivered by one team.
            </p>
            <div className="ip-footer-contact">
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              <a href={phoneHref}>{contactInfo.phone}</a>
            </div>
          </div>

          <nav className="ip-footer-col" aria-label="Company">
            <h2>Company</h2>
            <ul>
              {footerLinks.main.map((link) => (
                <li key={link.href}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="ip-footer-col" aria-label="More">
            <h2>More</h2>
            <ul>
              {footerLinks.secondary.map((link) => (
                <li key={link.href}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="ip-footer-col" aria-label="Where we work">
            <h2>Where we work</h2>
            <ul>
              {locations.map((l) => (
                <li key={l.slug}>
                  <Link to={`/locations/${l.slug}`}>
                    {l.city}, {l.country}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ip-footer-col">
            <h2>Offices</h2>
            <address>
              <strong>Head office</strong>
              459 Hamilton St SE
              <br />
              Atlanta, GA 30316
            </address>
            <address>
              <strong>India office</strong>
              Kolkata, West Bengal
            </address>
          </div>
        </div>

        <div className="ip-footer-credentials">
          <span>Registered MSME</span>
          <span>
            Udyam{" "}
            <a
              href="https://udyamregistration.gov.in/Udyam_Verify.aspx"
              target="_blank"
              rel="noopener noreferrer"
            >
              UDYAM-WB-10-0173118
            </a>
          </span>
          <span>GSTIN 19AALFI6029A1ZH</span>
        </div>

        <div className="ip-footer-bottom">
          <p>&copy; {new Date().getFullYear()} Infinititech Partners. All rights reserved.</p>
          <div className="ip-footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/refund-policy">Refund Policy</Link>
            <Link to="/payment">Payment</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
