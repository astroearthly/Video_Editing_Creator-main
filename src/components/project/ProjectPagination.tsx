import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectPaginationProps {
  previous: Project;
  next: Project;
}

function PaginationLink({ project, direction }: { project: Project; direction: "previous" | "next" }) {
  const isNext = direction === "next";
  const Arrow = isNext ? ArrowRight : ArrowLeft;
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      className={cn(
        "group flex items-center gap-6 py-10 md:py-12",
        isNext ? "md:flex-row-reverse md:text-right" : "",
      )}
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 ease-[var(--ease-cinema)] group-hover:scale-105 md:size-14">
        <Arrow className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className={cn("mono-label flex items-center gap-2 text-subtle-foreground", isNext && "md:justify-end")}>
          <span aria-hidden="true" className="size-1.5 rounded-[1px] bg-primary" />
          {isNext ? "Next project" : "Previous project"}
        </span>
        <span className="mt-2 block truncate text-3xl font-medium tracking-tight text-foreground transition-colors group-hover:text-primary md:text-5xl">
          {project.title}
        </span>
      </span>
    </Link>
  );
}

/** Previous / next links at the bottom of every project page. */
export function ProjectPagination({ previous, next }: ProjectPaginationProps) {
  return (
    <nav aria-label="More projects" className="mt-24 border-t border-border">
      <div className="grid md:grid-cols-2 md:divide-x md:divide-border">
        <div className="border-b border-border md:border-b-0 md:pr-10">
          <PaginationLink project={previous} direction="previous" />
        </div>
        <div className="md:pl-10">
          <PaginationLink project={next} direction="next" />
        </div>
      </div>
      <div className="border-t border-border pt-8">
        <Link
          to="/work"
          className="font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          All work →
        </Link>
      </div>
    </nav>
  );
}
