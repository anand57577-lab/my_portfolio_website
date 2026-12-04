import Skillscard from "./skillscard";
import { SKILL_CATEGORIES } from "./data/portfolioData";
import { useReveal } from "./hooks/useReveal";

export default function Skills() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="MySkills"
      ref={ref}
      className={`section-block reveal ${visible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Capabilities</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Technologies and tools I work with across web development, databases, and machine learning.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => (
            <Skillscard
              key={category.id}
              title={category.title}
              icon={category.icon}
              accent={category.accent}
              description={category.description}
              skills={category.items}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
