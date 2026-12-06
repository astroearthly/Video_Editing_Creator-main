import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { PlayIcon } from "@/components/shared/PlayIcon";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  /** Load the thumbnail immediately (use for the first row). */
  priority?: boolean;
}

function canPreviewOnHover() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Thumbnail card for the homepage grid. A muted preview only loads while hovered on desktop. */
export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const [previewing, setPreviewing] = useState(false);
  const [previewReady, setPreviewReady] = useState(false);

  const startPreview = () => {
    if (project.previewUrl && canPreviewOnHover()) setPreviewing(true);
  };
  const stopPreview = () => {
    setPreviewing(false);
    setPreviewReady(false);
  };

  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      className="group block"
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
    >
      <div className="relative aspect-video overflow-hidden bg-surface">
        <img
          src={project.thumbnail}
          alt={`${project.title} — ${project.category}`}
          width={1280}
          height={720}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className={cn(
            "h-full w-full object-cover transition-transform duration-[900ms] ease-[var(--ease-cinema)]",
            project.slug === "project-other-1"
              ? "scale-[1.18] group-hover:scale-[1.21]"
              : "group-hover:scale-[1.035]",
          )}
        />
        {previewing && project.previewUrl && (
          <video
            src={project.previewUrl}
            muted
            loop
            autoPlay
            playsInline
            preload="auto"
            aria-hidden="true"
            onPlaying={() => setPreviewReady(true)}
            className={cn(
              "absolute inset-0 h-full w-full scale-[1.035] object-cover transition-opacity duration-500",
              previewReady ? "opacity-100" : "opacity-0",
            )}
          />
        )}
        <div className="absolute inset-0 bg-overlay opacity-30 transition-opacity duration-500 group-hover:opacity-0" />
        <div className="absolute inset-0 grid place-items-center">
          <PlayIcon className="group-hover:scale-105" />
        </div>
      </div>
      <div className="mt-3.5 flex flex-col items-start">
        <h3 className="caps truncate text-foreground">{project.title}</h3>
        <span className="caps mt-1 text-[10px] tracking-wider text-subtle-foreground transition-colors group-hover:text-muted-foreground">
          {project.category}
        </span>
      </div>
    </Link>
  );
}
