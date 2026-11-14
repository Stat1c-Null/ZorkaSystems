import Link from "next/link";
import type { CSSProperties } from "react";
import { categoryLabels, type Project } from "@/lib/projects";
import ProjectMedia from "./ProjectMedia";

export default function WorkCard({ project, index = 0 }: { project: Project; index?: number }) {
  const style = {
    "--accent": project.theme.accent,
    "--accent-2": project.theme.glow,
    "--i": index,
    "--trace": `${6 + (index % 3) * 1.5}s`,
  } as CSSProperties;

  return (
    <Link href={`/portfolio/${project.slug}`} className="work-card panel" style={style}>
      <div className="work-card__art">
        <ProjectMedia media={project.cover} accent={project.theme.accent} />
      </div>
      <div className="work-card__body">
        <div className="work-card__top">
          <span className="tag">
            {categoryLabels[project.category]} / {project.year}
          </span>
          {project.demo && <span className="tag tag--demo">Test project</span>}
        </div>
        <h3 className="work-card__title">{project.title}</h3>
        <p className="muted">{project.tagline}</p>
      </div>
    </Link>
  );
}
