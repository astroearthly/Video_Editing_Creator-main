import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { siteConfig } from "@/data/site";
import { getAdjacentProjects, getProjectBySlug } from "@/data/projects";
import { ProjectVideoPlayer } from "@/components/project/ProjectVideoPlayer";
import { ProjectDetails } from "@/components/project/ProjectDetails";
import { ProjectPagination } from "@/components/project/ProjectPagination";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: `Project not found — ${siteConfig.name}` }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    const title = `${project.title} — ${siteConfig.name}`;
    const description = project.description[0] ?? `${project.category} project edited by ${siteConfig.name}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "video.other" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const adjacent = getAdjacentProjects(project.slug);
  const subline = [project.client, project.director && `dir. ${project.director}`, project.year].filter(Boolean);

  return (
    <article className="narrow-container pt-8 md:pt-14">
      <Link
        to="/work"
        className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        ← All work
      </Link>

      <header className="mt-8 md:mt-10">
        <p className="mono-label text-primary">{project.category}</p>
        <h1 className="mt-3 text-5xl font-medium leading-[0.95] tracking-tight text-foreground md:text-7xl">
          {project.title}
        </h1>
        {subline.length > 0 && (
          <p className="mt-4 text-lg text-muted-foreground md:text-xl">{subline.join(" · ")}</p>
        )}
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-8">
        <div>
          <ProjectVideoPlayer
            key={project.slug}
            videoUrl={project.videoUrl}
            poster={project.thumbnail}
            title={project.title}
          />
        </div>
        <ProjectDetails project={project} />
      </div>

      {adjacent && <ProjectPagination previous={adjacent.previous} next={adjacent.next} />}
    </article>
  );
}

function ProjectNotFound() {
  return (
    <div className="narrow-container py-32 text-center">
      <p className="mono-label text-primary">404</p>
      <h1 className="mt-4 font-serif text-5xl text-foreground">This project isn't here</h1>
      <Link
        to="/work"
        className="caps mt-8 inline-flex min-h-11 items-center border border-border-strong px-6 text-foreground transition-colors hover:border-primary hover:text-primary"
      >
        See all work
      </Link>
    </div>
  );
}
