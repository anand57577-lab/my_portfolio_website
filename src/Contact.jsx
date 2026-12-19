import { useState } from "react";
import { PROFILE } from "./data/portfolioData";
import Resume from "./assets/projects/S_Anand_Resume.pdf";
import { useReveal } from "./hooks/useReveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [ref, visible] = useReveal();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client if clipboard is blocked
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer className="contact-footer" id="Contact">
      <div
        ref={ref}
        className={`container contact-container reveal ${
          visible ? "is-visible" : ""
        }`}
      >
        <div className="contact-banner glass-card">
          <div className="contact-intro">
            <span className="section-eyebrow">Get In Touch</span>
            <h2 className="contact-title">Let&apos;s turn ideas into reality.</h2>
            <p className="contact-subtitle">
              Open to software development internships, full-stack web collaborations, and AI/ML projects. Reach out directly via email, phone, or social links.
            </p>

            <div className="contact-cta-row">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <i className="fa-regular fa-paper-plane" aria-hidden="true"></i>
                <span>Send an Email</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn btn-secondary"
              >
                <i
                  className={
                    copied ? "fa-solid fa-check" : "fa-regular fa-copy"
                  }
                  aria-hidden="true"
                ></i>
                <span>{copied ? "Email Copied!" : "Copy Email"}</span>
              </button>
              <a
                href={Resume}
                download="S_Anand_Resume.pdf"
                className="btn btn-ghost"
              >
                <i className="fa-solid fa-download" aria-hidden="true"></i>
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          <div className="contact-details-grid">
            <a
              href={`mailto:${PROFILE.email}`}
              className="contact-detail-card"
            >
              <div className="contact-detail-icon" aria-hidden="true">
                <i className="fa-regular fa-envelope"></i>
              </div>
              <div>
                <span className="contact-detail-label">Email</span>
                <span className="contact-detail-value">{PROFILE.email}</span>
              </div>
            </a>

            <a href={PROFILE.phoneHref} className="contact-detail-card">
              <div className="contact-detail-icon" aria-hidden="true">
                <i className="fa-solid fa-phone"></i>
              </div>
              <div>
                <span className="contact-detail-label">Phone</span>
                <span className="contact-detail-value">{PROFILE.phone}</span>
              </div>
            </a>

            <div className="contact-detail-card is-static">
              <div className="contact-detail-icon" aria-hidden="true">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div>
                <span className="contact-detail-label">Location</span>
                <span className="contact-detail-value">
                  {PROFILE.location.city}, {PROFILE.location.postal},{" "}
                  {PROFILE.location.state}
                </span>
              </div>
            </div>

            <div className="contact-socials-card">
              <span className="contact-detail-label">Social Profiles</span>
              <div className="contact-social-links">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                    aria-label={`${social.label}: ${social.handle}`}
                  >
                    <i className={social.icon} aria-hidden="true"></i>
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} {PROFILE.name}. Crafted with React &amp; Vite.
          </p>

          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#Home">Home</a>
            <a href="#About">About</a>
            <a href="#MySkills">Skills</a>
            <a href="#Projects">Projects</a>
            <a href="#Education">Education</a>
          </nav>

          <a href="#Home" className="back-to-top" aria-label="Back to top">
            <span>Top</span>
            <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
