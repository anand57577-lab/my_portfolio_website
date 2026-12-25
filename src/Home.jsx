import dp1 from "./assets/dp1.jpeg";
import Resume from "./assets/projects/S_Anand_Resume.pdf";
import { PROFILE } from "./data/portfolioData";

export default function Home() {
  return (
    <section className="hero-section" id="Home">
      <div className="hero-glow hero-glow-1" aria-hidden="true" />
      <div className="hero-glow hero-glow-2" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.headline}</span>
          </div>

          <p className="hero-greeting">Hi, I&apos;m</p>
          <h1 className="hero-name">{PROFILE.name}</h1>
          <h2 className="hero-role">
            Full Stack Developer <span className="text-gradient">&amp; AI Enthusiast</span>
          </h2>

          <p className="hero-tagline">{PROFILE.tagline}</p>

          <div className="hero-cta-group">
            <a href="#Projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>
            <a
              href={Resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <i className="fa-regular fa-eye" aria-hidden="true"></i>
              <span>View Resume</span>
            </a>
            <a
              href={Resume}
              download="S_Anand_Resume.pdf"
              className="btn btn-ghost"
              aria-label="Download Anand S Resume PDF"
            >
              <i className="fa-solid fa-download" aria-hidden="true"></i>
              <span>Download CV</span>
            </a>
          </div>

          <div className="hero-social-row">
            <span className="hero-social-label">Connect:</span>
            <ul className="social-icon-list">
              <li>
                <a
                  href="https://github.com/anand57577-lab"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Projects Profile"
                  title="GitHub (anand57577-lab)"
                >
                  <i className="fa-brands fa-github" aria-hidden="true"></i>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/anand57"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                >
                  <i className="fa-brands fa-linkedin-in" aria-hidden="true"></i>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/anand_the_chaser_?igsh=ZmI4azVwejhxZGpu"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Profile"
                  title="Instagram"
                >
                  <i className="fa-brands fa-instagram" aria-hidden="true"></i>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label={`Email ${PROFILE.email}`}
                  title={PROFILE.email}
                >
                  <i className="fa-regular fa-envelope" aria-hidden="true"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-frame">
            <div className="portrait-ring" aria-hidden="true" />
            <img
              className="hero-portrait"
              src={dp1}
              alt="Portrait of Anand S, Full Stack Developer and AI Enthusiast"
              width="340"
              height="340"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
