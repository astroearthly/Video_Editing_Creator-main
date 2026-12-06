import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

/** Description, metadata table, creative approach and credits shown beside the video. */
export function ProjectDetails({ project }: { project: Project }) {
  const meta = [
    { label: "Role", value: project.role },
    { label: "Format", value: project.format },
    { label: "Client", value: project.client },
    { label: "Year", value: project.year },
  ].filter((row): row is { label: string; value: string } => Boolean(row.value));

  return (
  <div className="flex flex-col gap-8">
    {project.description.length > 0 && (
      <div className="space-y-4 text-[15px] leading-[20px] text-muted-foreground">
        {project.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    )}

    <dl className="border-b border-border">
      {meta.map((row, index) => (
        <div
          key={row.label}
          className={`grid grid-cols-[6.5rem_1fr] items-baseline ${
  index === 0 ? "pt-1.5 pb-4" : "py-4"
}`}
        >
          <dt className="mono-label text-subtle-foreground">{row.label}</dt>
          <dd className="text-foreground">{row.value}</dd>
        </div>
      ))}
    </dl>

      {project.approach.length > 0 && (
      <section aria-labelledby="approach-heading">
        <h2 id="approach-heading" className="mono-label text-subtle-foreground">
          Creative approach
        </h2>
          <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
            {project.approach.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      {project.credits && project.credits.length > 0 && (
        <section aria-labelledby="credits-heading">
          <h2 id="credits-heading" className="mono-label text-subtle-foreground">
            Credits
          </h2>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            {project.credits.map((credit) => (
              <li key={`${credit.role}-${credit.name}`}>
                {credit.role}: {credit.name}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.externalUrl && (
      <a
        href={project.externalUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex w-fit items-center gap-2 border border-border-strong px-5 py-3 text-foreground transition-colors hover:border-foreground"
      >
          Watch the full piece
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
