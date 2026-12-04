import { describe, expect, it } from "vitest";
import { categories, filterProjectsByCategory, getAdjacentProjects, projects } from "./projects";

describe("project data", () => {
  it("gives every project a unique slug", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("only uses the five homepage categories", () => {
    for (const p of projects) expect(categories).toContain(p.category);
  });

  it("filters by category and shows everything for All", () => {
    expect(filterProjectsByCategory(projects, "All")).toHaveLength(projects.length);
    const films = filterProjectsByCategory(projects, "Film");
    expect(films.length).toBeGreaterThan(0);
    expect(films.every((p) => p.category === "Film")).toBe(true);
  });

  it("wraps previous/next navigation around the list", () => {
    const first = projects[0]!;
    const last = projects[projects.length - 1]!;
    expect(getAdjacentProjects(first.slug)?.previous.slug).toBe(last.slug);
    expect(getAdjacentProjects(last.slug)?.next.slug).toBe(first.slug);
  });
});
