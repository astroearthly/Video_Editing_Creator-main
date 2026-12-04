import type { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

interface PortfolioGridProps {
  projects: Project[];
  /** Changing this replays the quick fade-in (e.g. pass the active filter). */
  animationKey?: string;
}

export function PortfolioGrid({ projects, animationKey }: PortfolioGridProps) {
  if (projects.length === 0) {
    return <p className="py-24 text-center text-muted-foreground">No projects in this category yet.</p>;
  }

  return (
    <ul key={animationKey} className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <li
          key={project.slug}
          className="animate-card-in"
          style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
        >
          <ProjectCard project={project} priority={index < 3} />
        </li>
      ))}
    </ul>
  );
}
