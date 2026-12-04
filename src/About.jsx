import { ACHIEVEMENTS_LIST, PROFILE, PROJECTS_LIST } from "./data/portfolioData";
import { useReveal } from "./hooks/useReveal";

export default function About() {
  const [ref, visible] = useReveal();
  const liveCount = PROJECTS_LIST.filter((p) => Boolean(p.liveUrl)).length;

  const highlights = [
    {
      icon: "fa-solid fa-briefcase",
      value: "AI/ML Intern",
      label: "Aenexz Tech Pvt Ltd (3 Months)",
    },
    {
      icon: "fa-solid fa-trophy",
      value: "National Finalist",
      label: "28th Rank • Codex 48 Hackathon (2026)",
    },
    {
      icon: "fa-solid fa-diagram-project",
      value: `${PROJECTS_LIST.length} Projects`,
      label: "Full-Stack & Applied ML Builds",
    },
    {
      icon: "fa-solid fa-rocket",
      value: `${liveCount} Live Demos`,
      label: "Deployed on Vercel & HF Spaces",
    },
  ];

  return (
    <section
      id="About"
      ref={ref}
      className={`section-block reveal ${visible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Introduction</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Combining full-stack web engineering with applied machine learning to build practical, user-ready products.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-story glass-card">
            <h3 className="about-card-heading">Developer &amp; AI Explorer</h3>
            <p className="about-bio">{PROFILE.aboutBio}</p>
            <p className="about-bio">
              From building influencer campaign analytics platforms and PostgreSQL-backed e-commerce stores to training CNN image classifiers and AI resume-intelligence tools, I focus on writing clean, maintainable code with thoughtful UI/UX.
            </p>

            <div className="about-meta-row">
              <div className="about-meta-item">
                <span className="meta-label">
                  <i className="fa-solid fa-certificate" aria-hidden="true"></i> Certifications
                </span>
                <span className="meta-value">
                  {ACHIEVEMENTS_LIST.map((a) => a.title).join(" • ")}
                </span>
              </div>

              <div className="about-meta-item">
                <span className="meta-label">
                  <i className="fa-solid fa-language" aria-hidden="true"></i> Languages
                </span>
                <span className="meta-value">{PROFILE.languages.join(" • ")}</span>
              </div>
            </div>
          </div>

          <div className="about-highlights">
            {highlights.map((item) => (
              <div key={item.label} className="highlight-card glass-card">
                <div className="highlight-icon">
                  <i className={item.icon} aria-hidden="true"></i>
                </div>
                <div className="highlight-value">{item.value}</div>
                <div className="highlight-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
