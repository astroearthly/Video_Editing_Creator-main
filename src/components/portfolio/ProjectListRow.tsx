import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectListRowProps {
  project: Project;
  index: number;
}

/** One row of the "All work" index list. */
export function ProjectListRow({ project, index }: ProjectListRowProps) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      className="group grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-5 border-b border-border py-5 transition-colors duration-300 hover:bg-surface/60 sm:grid-cols-[9.5rem_minmax(0,1fr)_auto] md:grid-cols-[3rem_9.5rem_minmax(0,1fr)_auto] md:gap-10 md:px-3"
    >
      <span className="hidden font-mono text-xs text-subtle-foreground md:block">
        {String(index + 1).padStart(2, "0")}.
      </span>
      <div className="aspect-video overflow-hidden bg-surface">
        <img
          src={project.thumbnail}
          alt=""
          width={320}
          height={180}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-85 transition duration-700 ease-[var(--ease-cinema)] group-hover:scale-105 group-hover:opacity-100"
        />
      </div>
      <div className="min-w-0">
        {project.client && <p className="mono-label truncate text-primary">{project.client}</p>}
        <h3 className="mt-1 truncate font-serif text-2xl leading-tight text-foreground transition-transform duration-500 ease-[var(--ease-cinema)] group-hover:translate-x-1 md:text-[2rem]">
          {project.title}
        </h3>
        {project.director && (
          <p className="mt-1 truncate font-mono text-[0.7rem] tracking-[0.12em] text-subtle-foreground">
            Dir. {project.director}
            {project.year ? ` · ${project.year}` : ""}
          </p>
        )}
      </div>
      <div className="hidden items-center gap-4 sm:flex">
        <span className="mono-label border border-border-strong px-3 py-1.5 text-subtle-foreground">
          {project.category}
        </span>
        <ArrowUpRight
          className="size-4 text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
