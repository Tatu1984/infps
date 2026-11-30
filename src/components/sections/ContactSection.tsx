import { Link } from "react-router-dom";
import { LogoMark } from "@/components/brand";
import { contactInfo } from "@/data/data";

export const ContactSection = () => (
  <section id="contact" className="ip-cta">
    <div className="ip-container ip-cta-inner">
      <LogoMark className="ip-cta-mark" />
      <div className="ip-cta-copy">
        <h2>Tell us what you need to ship</h2>
        <p>
          Schedule a consultation with our team. We will talk through your
          challenges and how we can help you get to production.
        </p>
      </div>
      <div className="ip-cta-actions">
        <Link to="/contact" className="ip-btn ip-btn--navy">
          Schedule consultation
        </Link>
        <p>
          <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
          <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}>{contactInfo.phone}</a>
        </p>
      </div>
    </div>
  </section>
);
