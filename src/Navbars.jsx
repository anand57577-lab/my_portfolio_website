import { useEffect, useState } from "react";
import Resume from "./assets/projects/S_Anand_Resume.pdf";

const NAV_ITEMS = [
  { id: "Home", label: "Home" },
  { id: "About", label: "About" },
  { id: "MySkills", label: "Skills" },
  { id: "Projects", label: "Projects" },
  { id: "Education", label: "Education" },
  { id: "Contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("Home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#Home" className="brand-mark" aria-label="S Anand Home">
          <span className="brand-bracket">&lt;</span>
          <span className="brand-name">S Anand</span>
          <span className="brand-bracket">/&gt;</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeId === item.id ? "is-active" : ""}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a
            href={Resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-nav-resume"
          >
            <i className="fa-regular fa-file-lines" aria-hidden="true"></i>
            <span>Resume</span>
          </a>

          <button
            type="button"
            className={`hamburger-btn ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav-drawer"
        className={`mobile-nav ${menuOpen ? "is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-nav-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`mobile-nav-link ${activeId === item.id ? "is-active" : ""}`}
                onClick={handleLinkClick}
                tabIndex={menuOpen ? 0 : -1}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="mobile-nav-cta-row">
            <a
              href={Resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mobile-resume-btn"
              onClick={handleLinkClick}
              tabIndex={menuOpen ? 0 : -1}
            >
              <i className="fa-regular fa-file-lines" aria-hidden="true"></i>
              <span>View Resume</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
