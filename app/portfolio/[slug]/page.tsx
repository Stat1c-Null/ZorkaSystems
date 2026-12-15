import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/Chrome";
import Gallery from "@/components/Gallery";
import ProjectMedia from "@/components/ProjectMedia";
import Reveal from "@/components/Reveal";
import { categoryLabels, getProject, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  // Everything visual on this page is driven by project.theme.
  const theme = { "--accent": project.theme.accent, "--accent-2": project.theme.glow } as CSSProperties;

  return (
    <article className="project" style={theme}>
      <header className="page-head">
        <span className="page-head__ghost" aria-hidden="true">
          {project.year}
        </span>
        <div className="btn-row">
          <ButtonLink href="/portfolio" back>
            All projects
          </ButtonLink>
        </div>
        <div className="btn-row">
          <span className="tag">
            {categoryLabels[project.category]} / {project.year}
          </span>
          {project.demo && <span className="tag tag--demo">Test project, placeholder content</span>}
        </div>
        <h1 className="page-head__title">{project.title}</h1>
        <p className="lede">{project.tagline}</p>
        {project.url && (
          <div className="btn-row">
            <a href={project.url} className="btn btn--solid" target="_blank" rel="noopener noreferrer">
              Visit the live site
              <span className="btn__chev" aria-hidden="true" />
            </a>
          </div>
        )}
      </header>

      <Reveal>
        <div className="project__cover panel">
          <ProjectMedia media={project.cover} accent={project.theme.accent} sizes="100vw" />
        </div>
      </Reveal>

      <section className="section">
        <div className={`project__body project__body--${project.theme.layout}`}>
          <Reveal>
            <dl className="facts panel">
              <div>
                <dt>Client</dt>
                <dd>{project.client}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt>What we did</dt>
                <dd>{project.services.join(", ")}</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>{project.stack.join(", ")}</dd>
              </div>
            </dl>
          </Reveal>

          <div className="story">
            <Reveal>
              <p className="story__summary">{project.summary}</p>
            </Reveal>
            {project.sections.map((section) => (
              <Reveal key={section.heading}>
                <section>
                  <h2 className="h3">{section.heading}</h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="rule" aria-hidden="true" />

      <section className="section">
        <Reveal className="section__head">
          <h2 className="h2">Pictures</h2>
          <p className="lede">Select a picture to view it full screen.</p>
        </Reveal>
        <Gallery items={project.gallery} accent={project.theme.accent} />
      </section>

      <Reveal>
        <Link href={`/portfolio/${next.slug}`} className="next-project panel">
          <span className="tag">Next project</span>
          <span className="next-project__title">{next.title}</span>
          <span className="muted">{next.tagline}</span>
        </Link>
      </Reveal>
    </article>
  );
}
