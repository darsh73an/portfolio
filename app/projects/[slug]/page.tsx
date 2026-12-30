import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Database,
  GitBranch,
  Globe,
  Layers3,
  Server,
  Workflow,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectActions, ProjectStack } from "@/components/projects";
import { ProjectVisual } from "@/components/project-visuals";
import { Card, CardLabel, ExternalLink, InlineLink } from "@/components/ui";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };
const icons = {
  web: Globe,
  api: Server,
  queue: Layers3,
  worker: Boxes,
  data: Database,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return { title: "Project not found" };
  const url = `/projects/${slug}`;
  return {
    title: `${project.name} case study`,
    description: project.solution,
    alternates: { canonical: url },
    openGraph: {
      title: `${project.name} · Darshan R`,
      description: project.solution,
      url,
      images: [
        {
          url: project.screenshot.src,
          width: project.screenshot.width,
          height: project.screenshot.height,
          alt: project.screenshot.alt,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  const other = projects.find((entry) => entry.slug !== slug)!;

  return (
    <main
      id="main-content"
      className={`page-shell case-shell project-${slug}`}
      tabIndex={-1}
    >
      <Link href="/#projects" className="back-link">
        <ArrowLeft size={17} aria-hidden="true" /> Selected work
      </Link>
      <Card className="case-hero" aria-labelledby="case-title" order={0}>
        <header className="project-heading case-heading">
          <div>
            <CardLabel icon={<Layers3 size={15} />}>
              Project case study
            </CardLabel>
            <h1 id="case-title">
              {project.name}
              <span aria-hidden="true">.</span>
            </h1>
            <p>{project.tagline}</p>
          </div>
          <ProjectActions project={project} detail />
        </header>
        <div className="case-hero-grid">
          <div className="case-intro">
            <div>
              <h2>The problem</h2>
              <p>{project.problem}</p>
            </div>
            <div>
              <h2>The solution</h2>
              <p>{project.solution}</p>
            </div>
            <ProjectStack />
          </div>
          <ProjectVisual slug={project.slug} />
        </div>
      </Card>

      <section
        className="page-section case-section"
        aria-labelledby="results-heading"
      >
        <header className="section-heading">
          <div>
            <h2 id="results-heading">
              Measured results<span aria-hidden="true">.</span>
            </h2>
          </div>
          <InlineLink href={project.verificationSource}>
            Verification notes
          </InlineLink>
        </header>
        <div className="case-metrics bento">
          {project.metrics.map((metric) => (
            <Card key={metric.figure} className="case-metric">
              <strong>{metric.figure}</strong>
              <h3>{metric.label}</h3>
              <p>{metric.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      <section
        className="page-section case-section"
        id="architecture"
        aria-labelledby="architecture-heading"
        tabIndex={-1}
      >
        <header className="section-heading">
          <div>
            <span className="section-caption">
              <Workflow size={16} aria-hidden="true" /> System design
            </span>
            <h2 id="architecture-heading">
              Architecture<span aria-hidden="true">.</span>
            </h2>
          </div>
          <InlineLink href={project.architectureSource}>
            Repository architecture
          </InlineLink>
        </header>
        <Card className="architecture-card">
          <h3>Request and data flow</h3>
          <p className="architecture-note">
            {slug === "devrank"
              ? "Express and the worker share PostgreSQL. The worker also uses the provider APIs and optional advisory service."
              : "Express and the worker share PostgreSQL. Express resolves GitHub pins and the worker reads pinned Git objects."}
          </p>
          <ol
            className="architecture-flow"
            aria-label="Architecture diagram, from request to publication"
          >
            {project.stages.map(({ name, role, technology }, index) => {
              const Icon = icons[technology];
              return (
                <li key={name}>
                  <Icon size={21} aria-hidden="true" />
                  <strong>{name}</strong>
                  <span>{role}</span>
                  {index < project.stages.length - 1 && (
                    <ArrowRight
                      className="flow-arrow"
                      size={16}
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ol>
          <ol className="flow-detail">
            {project.flow.map((stage) => (
              <li key={stage}>{stage}</li>
            ))}
          </ol>
        </Card>
      </section>

      <section
        className="page-section case-section"
        aria-labelledby="decisions-heading"
      >
        <header className="section-heading">
          <div>
            <h2 id="decisions-heading">
              Engineering decisions<span aria-hidden="true">.</span>
            </h2>
          </div>
        </header>
        <div className="case-decisions bento">
          <Card className="case-challenges">
            <CardLabel icon={<GitBranch size={15} />}>
              Challenges and trade-offs
            </CardLabel>
            {project.challenges.map(({ title, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </Card>
          <div className="case-decision-side">
            <Card className="case-note">
              <h3>Performance</h3>
              <p>{project.performance}</p>
            </Card>
            <Card className="case-note">
              <h3>Testing strategy</h3>
              <p>{project.testing}</p>
            </Card>
          </div>
        </div>
      </section>
      <section
        className="page-section case-section"
        aria-labelledby="screenshot-heading"
      >
        <header className="section-heading">
          <div>
            <h2 id="screenshot-heading">
              Application screenshot<span aria-hidden="true">.</span>
            </h2>
          </div>
          <InlineLink href={project.screenshot.source}>
            Original capture
          </InlineLink>
        </header>
        <figure className="case-screenshot card">
          <ExternalLink
            href={project.screenshot.src}
            aria-label="Open full-size application screenshot"
          >
            <Image
              src={project.screenshot.src}
              alt={project.screenshot.alt}
              width={project.screenshot.width}
              height={project.screenshot.height}
              sizes="(max-width: 740px) 94vw, (max-width: 1250px) 90vw, 1130px"
            />
          </ExternalLink>
          <figcaption>{project.screenshot.caption}</figcaption>
        </figure>
      </section>
      <footer className="case-footer">
        <Link className="button button-secondary" href="/#projects">
          <ArrowLeft size={17} aria-hidden="true" /> Selected work
        </Link>
        <ExternalLink
          className="button button-secondary"
          href={project.repository}
        >
          Repository <ArrowUpRight size={16} aria-hidden="true" />
        </ExternalLink>
        <Link
          className="button button-primary"
          href={`/projects/${other.slug}`}
        >
          {other.name} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </footer>
    </main>
  );
}
