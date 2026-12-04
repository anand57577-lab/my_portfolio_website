import { useMemo, useState } from "react";
import { PROJECTS_LIST } from "./data/portfolioData";
import ProjectVisual from "./components/ProjectVisual";
import { useReveal } from "./hooks/useReveal";

const CATEGORIES = ["All", "AI & ML", "Full-Stack & Web"];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [ref, visible] = useReveal();

  const counts = useMemo(() => {
    return {
      All: PROJECTS_LIST.length,
      "AI & ML": PROJECTS_LIST.filter((p) => p.category === "AI & ML").length,
      "Full-Stack & Web": PROJECTS_LIST.filter(
        (p) => p.category === "Full-Stack & Web"
      ).length,
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS_LIST;
    return PROJECTS_LIST.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="Projects"
      ref={ref}
      className={`section-block reveal ${visible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="section-header projects-header">
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Full-stack web applications, AI-assisted platforms, and machine-learning models built and deployed.
          </p>

          <div
            className="project-filters"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-tab ${
                  selectedCategory === category ? "is-active" : ""
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                <span>{category}</span>
                <span className="filter-count">{counts[category]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card glass-card">
              <div className="project-media">
                {project.image ? (
  <img
    src={project.image}
    alt={`${project.title} project screenshot`}
    className="project-image"
  />
) : (
  <ProjectVisual
    type={project.visualType}
    title={project.title}
  />
)}
                <div className="project-media-badges">
                  <span className="project-category-badge">
                    {project.category}
                  </span>
                  {project.liveUrl && (
                    <span className="project-live-badge">
                      <span className="live-dot" aria-hidden="true" />
                      Live
                    </span>
                  )}
                </div>
              </div>

              <div className="project-body">
                <div className="project-title-group">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-repo-slug">{project.repoName}</span>
                </div>

                <p className="project-description">{project.description}</p>

                <ul className="project-tech-list" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="project-tech-tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-actions">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-project btn-project-github"
                    aria-label={`View ${project.title} source code on GitHub`}
                  >
                    <i className="fa-brands fa-github" aria-hidden="true"></i>
                    <span>GitHub</span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-project btn-project-live"
                      aria-label={`Open ${project.title} live demo`}
                    >
                      <i
                        className="fa-solid fa-arrow-up-right-from-square"
                        aria-hidden="true"
                      ></i>
                      <span>Live Demo</span>
                    </a>
                  )}

                  {project.apiUrl && (
                    <a
                      href={project.apiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-project btn-project-api"
                      aria-label={`Open ${project.title} backend API`}
                    >
                      <i className="fa-solid fa-server" aria-hidden="true"></i>
                      <span>Backend API</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
