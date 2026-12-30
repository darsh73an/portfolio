import { ArrowRight, ArrowUpRight, GitBranch, Layers3 } from "lucide-react";
import Link from "next/link";
import { projectStack } from "@/lib/portfolio";
import { projects, type PortfolioProject } from "@/lib/projects";
import { BrandIcon } from "./brand-icon";
import { ProjectVisual } from "./project-visuals";
import { Card, ExternalLink } from "./ui";

export function ProjectActions({
  project,
  detail = false,
}: {
  project: PortfolioProject;
  detail?: boolean;
}) {
  return (
    <div className="project-actions">
      <ExternalLink
        className="small-button"
        href={project.repository}
        aria-label={`${project.name} repository`}
      >
        <BrandIcon name="GitHub" size={15} /> <span>Repository</span>
        <ArrowUpRight size={12} aria-hidden="true" />
      </ExternalLink>
      {detail ? (
        <a
          className="small-button"
          href="#architecture"
          aria-label={`${project.name} architecture`}
        >
          <GitBranch size={15} aria-hidden="true" /> <span>Architecture</span>
        </a>
      ) : (
        <Link
          className="small-button"
          href={`/projects/${project.slug}#architecture`}
          aria-label={`${project.name} architecture`}
        >
          <GitBranch size={15} aria-hidden="true" /> <span>Architecture</span>
        </Link>
      )}
    </div>
  );
}

export function ProjectStack() {
  return (
    <ul className="project-stack" aria-label="Project technology stack">
      {projectStack.map((tech) => (
        <li key={tech}>
          <BrandIcon name={tech} size={14} />
          {tech}
        </li>
      ))}
    </ul>
  );
}

export function Projects() {
  return (
    <section
      className="page-section"
      id="projects"
      aria-labelledby="projects-title"
      tabIndex={-1}
    >
      <header className="section-heading">
        <div>
          <span className="section-caption">
            <Layers3 size={15} aria-hidden="true" /> Portfolio projects
          </span>
          <h2 id="projects-title">
            Selected work<span aria-hidden="true">.</span>
          </h2>
        </div>
        <p>Full-stack projects in developer evaluation and code analysis.</p>
      </header>
      <div className="project-grid bento">
        {projects.map((project) => (
          <Card
            key={project.slug}
            className={`project-card project-${project.slug}`}
            aria-labelledby={`${project.slug}-title`}
          >
            <header className="project-heading">
              <div>
                <h3 id={`${project.slug}-title`}>
                  <Link href={`/projects/${project.slug}`}>{project.name}</Link>
                </h3>
                <p>{project.tagline}</p>
              </div>
              <ProjectActions project={project} />
            </header>
            <ProjectVisual slug={project.slug} />
            <div className="project-body">
              <p>
                {project.problem} {project.solution}
              </p>
              <ProjectStack />
              <ul className="project-metrics">
                {project.metrics.map((metric) => (
                  <li key={metric.figure}>
                    <strong>{metric.figure}</strong>
                    <span>{metric.label}</span>
                    {"context" in metric && <small>{metric.context}</small>}
                  </li>
                ))}
              </ul>
              <Link href={`/projects/${project.slug}`} className="case-link">
                Read {project.name} case study{" "}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
