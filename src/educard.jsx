export default function Educationcard({
  institution,
  fullInstitution,
  degree,
  course,
  period,
  status,
  grade,
  logo,
  isCurrent,
  courseworkProject,
}) {
  return (
    <article className={`edu-timeline-item ${isCurrent ? "is-current" : ""}`}>
      <div className="edu-timeline-marker" aria-hidden="true">
        <span className="edu-marker-dot" />
      </div>

      <div className="edu-card glass-card">
        <div className="edu-card-top">
          <div className="edu-logo-wrap">
            <img
              src={logo}
              alt={`${institution} emblem`}
              className="edu-logo"
              loading="lazy"
            />
          </div>

          <div className="edu-card-meta">
            <div className="edu-badges">
              <span className="edu-period-badge">{period}</span>
              <span className="edu-grade-badge">{grade}</span>
            </div>
            <h3 className="edu-institution">{institution}</h3>
            <p className="edu-full-name">{fullInstitution}</p>
          </div>
        </div>

        <div className="edu-card-body">
          <div className="edu-degree-row">
            <span className="edu-degree">{degree}</span>
            <span className="edu-divider" aria-hidden="true">•</span>
            <span className="edu-course">{course}</span>
          </div>
          <p className="edu-status">{status}</p>

          {courseworkProject && (
            <div className="edu-coursework-box">
              <div className="edu-coursework-info">
                <span className="edu-coursework-label">
                  <i className="fa-solid fa-microchip" aria-hidden="true"></i> Academic IoT Coursework
                </span>
                <p className="edu-coursework-title">{courseworkProject.title}</p>
              </div>
              <a
                href={courseworkProject.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-inline-pdf"
              >
                <i className="fa-regular fa-file-pdf" aria-hidden="true"></i>
                <span>View Report</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
