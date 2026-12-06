import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { categories, filterProjectsByCategory, projects, type ProjectCategory } from "@/data/projects";
import { CategoryFilter, type FilterValue } from "@/components/portfolio/CategoryFilter";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";

const title = `${siteConfig.name} — ${siteConfig.role}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: siteConfig.description },
      { property: "og:title", content: title },
      { property: "og:description", content: siteConfig.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [activeCategory, setActiveCategory] = useState<FilterValue<ProjectCategory>>("All");
  const visibleProjects = filterProjectsByCategory(projects, activeCategory);

  return (
    <>
      <section className="page-container pb-8 pt-4 text-center md:pb-10 md:pt-6">
        <h1 className="mx-auto max-w-3xl text-base uppercase leading-relaxed tracking-[0.16em] text-muted-foreground md:text-xl">
          {siteConfig.tagline}
        </h1>
      </section>

      <section aria-label="Portfolio" className="page-container">
        <CategoryFilter
          categories={categories}
          active={activeCategory}
          onChange={setActiveCategory}
          className="mb-8 md:mb-10"
        />
        <PortfolioGrid projects={visibleProjects} animationKey={activeCategory} />
      </section>

      {/* <div className="page-container mt-20 text-center">
        <Link
          to="/work"
          className="caps inline-flex items-center gap-3 border-b border-border-strong py-2 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
        >
          See all work <span aria-hidden="true">→</span>
        </Link>
      </div> */}
    </>
  );
}
