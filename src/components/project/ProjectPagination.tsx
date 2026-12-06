import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectPaginationProps {
  previous: Project;
  next: Project;
}

export function ProjectPagination({ previous, next }: ProjectPaginationProps) {
  return (
    <nav
      aria-label="Project navigation"
      className="mt-14 flex items-center justify-between border-t border-border pt-5 text-muted-foreground"
    >
      <Link
        to="/work/$slug"
        params={{ slug: previous.slug }}
        aria-label={`Previous project: ${previous.title}`}
        className="group inline-flex p-1 transition-colors hover:text-foreground"
      >
        <ArrowLeft
          className="size-4 transition-transform group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
      </Link>

      <Link
        to="/work/$slug"
        params={{ slug: next.slug }}
        aria-label={`Next project: ${next.title}`}
        className="group inline-flex p-1 transition-colors hover:text-foreground"
      >
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
    </nav>
  );
}