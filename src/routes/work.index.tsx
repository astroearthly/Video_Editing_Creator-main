import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { categories, filterProjectsByCategory, projects, type ProjectCategory } from "@/data/projects";
import { CategoryFilter, type FilterValue } from "@/components/portfolio/CategoryFilter";
import { ProjectListRow } from "@/components/portfolio/ProjectListRow";
import { FadeIn } from "@/components/shared/FadeIn";

const title = `All Work — ${siteConfig.name}`;
const description = `Every project by ${siteConfig.name}: commercials, brand films, short films and documentaries.`;

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AllWorkPage,
});

function AllWorkPage() {
  const [activeCategory, setActiveCategory] = useState<FilterValue<ProjectCategory>>("All");
  const visibleProjects = filterProjectsByCategory(projects, activeCategory);

  return (
    <>
      <section className="border-y border-border bg-surface">
        <div className="page-container flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between md:py-14">
          <h1 className="font-serif text-6xl leading-none text-foreground md:text-7xl">
            All <em className="text-primary">Work</em>
          </h1>
          <p className="caps hidden max-w-md text-right leading-loose text-subtle-foreground md:block">
            {categories.join(" · ")}
          </p>
        </div>
      </section>

      <section aria-label="Project index" className="page-container pt-8">
        <CategoryFilter
          categories={categories}
          active={activeCategory}
          onChange={setActiveCategory}
          variant="boxed"
          className="pb-8"
        />
        <div className="border-t border-border">
          {visibleProjects.length === 0 ? (
            <p className="py-24 text-center text-muted-foreground">No projects in this category yet.</p>
          ) : (
            <ul key={activeCategory}>
              {visibleProjects.map((project, index) => (
                <li key={project.slug} className="animate-card-in" style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}>
                  <ProjectListRow project={project} index={index} />
                </li>
              ))}
            </ul>
          )}
        </div>
        <FadeIn className="mt-10">
          <p className="font-mono text-xs text-subtle-foreground">
            {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
          </p>
        </FadeIn>
      </section>
    </>
  );
}
