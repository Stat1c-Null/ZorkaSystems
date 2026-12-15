"use client";

import { useState } from "react";
import type { Project } from "@/lib/projects";
import type { ServiceId } from "@/lib/services";
import WorkCard from "./WorkCard";

const FILTERS: { id: ServiceId | "all"; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "web", label: "Websites" },
  { id: "app", label: "Web applications" },
  { id: "mobile", label: "Mobile apps" },
  { id: "bot", label: "Bots" },
];

export default function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<ServiceId | "all">("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  // Only offer filters that lead somewhere.
  const filters = FILTERS.filter((f) => f.id === "all" || projects.some((p) => p.category === f.id));

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by type">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className="chip"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {shown.length > 0 ? (
        <div className="work-grid" key={filter}>
          {shown.map((project, i) => (
            <WorkCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      ) : (
        <div className="sidecard panel">
          <p>No projects of this type are published yet.</p>
          <div>
            <button type="button" className="btn" onClick={() => setFilter("all")}>
              Show all work
            </button>
          </div>
        </div>
      )}
    </>
  );
}
