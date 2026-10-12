import { PROJECTS } from '@/app/config';

export function ProjectsSection() {
  return (
    <section id="projects" className="portfolio-section">
      <div className="section-header">
        <span className="section-label">Things I&apos;ve built</span>
      </div>
      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <div key={project.name} className="project-card">
            <p className="project-name">{project.name}</p>
            <p className="edu-meta">{project.date}</p>
            <div className="project-desc">
              {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="tech-pill-row">
              {project.tech.map((t) => <span key={t} className="tech-pill">{t}</span>)}
            </div>
            {project.links.length > 0 && (
              <div className="project-links">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} className="project-link" target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
