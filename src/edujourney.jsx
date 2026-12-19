import Educationcard from "./educard";
import {
  ACHIEVEMENTS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
} from "./data/portfolioData";
import { useReveal } from "./hooks/useReveal";
import SmartHelmetPDF from "./assets/projects/SmartHelmet.pdf";

export default function Educationjourney() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="Education"
      ref={ref}
      className={`section-block reveal ${visible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Experience &amp; Academics</span>
          <h2 className="section-title">Experience &amp; Education</h2>
          <p className="section-subtitle">
            Hands-on AI/ML internship experience, academic journey, and verified certifications.
          </p>
        </div>

        <div className="exp-edu-layout">
          <div className="exp-column">
            <h3 className="subsection-heading">
              <i className="fa-solid fa-briefcase" aria-hidden="true"></i>
              <span>Experience</span>
            </h3>

            {EXPERIENCE_LIST.map((exp) => (
              <article key={exp.id} className="exp-card glass-card">
                <div className="exp-card-head">
                  <div>
                    <span className="edu-period-badge">{exp.duration}</span>
                    <h4 className="exp-role">{exp.role}</h4>
                    <p className="exp-company">{exp.company}</p>
                  </div>
                  <span className="exp-breakdown">{exp.breakdown}</span>
                </div>
                <ul className="exp-points">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}

            <h3 className="subsection-heading achievements-heading">
              <i className="fa-solid fa-award" aria-hidden="true"></i>
              <span>Certifications &amp; Achievements</span>
            </h3>

            <div className="achievements-stack">
              {ACHIEVEMENTS_LIST.map((item) => (
                <div key={item.id} className="achievement-card glass-card">
                  <div className="achievement-info">
                    <div className="achievement-icon" aria-hidden="true">
                      <i className={item.icon}></i>
                    </div>
                    <div>
                      <h4 className="achievement-title">{item.title}</h4>
                      <p className="achievement-detail">{item.detail}</p>
                    </div>
                  </div>
                  {item.certificateUrl && (
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cert-view"
                      aria-label={`View ${item.title} certificate`}
                    >
                      <i
                        className="fa-solid fa-arrow-up-right-from-square"
                        aria-hidden="true"
                      ></i>
                      <span>View Certificate</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="edu-column">
            <h3 className="subsection-heading">
              <i className="fa-solid fa-graduation-cap" aria-hidden="true"></i>
              <span>Education Timeline</span>
            </h3>

            <div className="edu-timeline">
              {EDUCATION_LIST.map((edu, index) => (
                <Educationcard
                  key={edu.id}
                  institution={edu.institution}
                  fullInstitution={edu.fullInstitution}
                  degree={edu.degree}
                  course={edu.course}
                  period={edu.period}
                  status={edu.status}
                  grade={edu.grade}
                  logo={edu.logo}
                  isCurrent={index === 0}
                  courseworkProject={
                    edu.courseworkProject
                      ? { ...edu.courseworkProject, pdfUrl: SmartHelmetPDF }
                      : null
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
