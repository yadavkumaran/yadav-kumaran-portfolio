import { ExternalLink, Github, Rocket } from "lucide-react";
import { projects } from "../data/portfolio.js";

export default function Projects() {
  return (
    <section className="section-shell projects" id="projects">
      <div className="section-heading" data-reveal>
        <span>Projects</span>
        <h2>Selected work across commerce, education, AI healthcare, and agritech.</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className={`project-card accent-${project.accent}`} key={project.title} data-reveal>
            <div className="project-media" aria-hidden="true">
              <Rocket size={34} />
              <span>{project.category}</span>
            </div>
            <div className="project-body">
              <p>{project.category}</p>
              <h3>{project.title}</h3>
              <span>{project.description}</span>
              <div className="feature-list">
                {project.features.map((feature) => (
                  <small key={feature}>{feature}</small>
                ))}
              </div>
              <div className="stack-list">
                {project.stack.map((item) => (
                  <em key={item}>{item}</em>
                ))}
              </div>
              <div className="project-actions">
                <a href="#" aria-label={`${project.title} live demo`}>
                  <ExternalLink size={17} />
                  Live Demo
                </a>
                <a href="#" aria-label={`${project.title} GitHub`}>
                  <Github size={17} />
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
