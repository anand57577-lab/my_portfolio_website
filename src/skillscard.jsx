export default function Skillscard({ title, icon, accent, description, skills }) {
  return (
    <article className={`skill-card glass-card accent-${accent}`}>
      <div className="skill-card-head">
        <div className="skill-icon-box" aria-hidden="true">
          <i className={icon}></i>
        </div>
        <div>
          <h3 className="skill-card-title">{title}</h3>
          <p className="skill-card-desc">{description}</p>
        </div>
      </div>

      <ul className="skill-pill-list">
        {skills.map((skill) => (
          <li key={skill} className="skill-pill">
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}
