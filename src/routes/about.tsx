import { createFileRoute, Link } from "@tanstack/react-router";
import { siteConfig } from "@/data/site";
import { categories } from "@/data/projects";
import { FadeIn } from "@/components/shared/FadeIn";

const title = `About — ${siteConfig.name}`;
const description = `About ${siteConfig.name}, ${siteConfig.role.toLowerCase()}.`;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

/* PLACEHOLDER copy — replace with your own words. */
const intro = [
  "Write a short introduction here: who you are, the kind of work you cut and the people you like to collaborate with.",
  "Add a second paragraph about how you work — from first assembly to final grade — and what clients can expect when they bring you a project.",
];

function AboutPage() {
  return (
    <div className="narrow-container pt-10 md:pt-16">
      <header>
        <h1 className="text-5xl font-bold uppercase leading-none tracking-tight text-foreground md:text-7xl">
          {siteConfig.name}
        </h1>
        <p className="mt-4 text-lg uppercase tracking-[0.12em] text-muted-foreground md:text-xl">{siteConfig.role}</p>
      </header>

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16">
        <FadeIn>
          <div className="aspect-[4/5] overflow-hidden bg-surface">
            <img
              src="/thumbnails/forty-takes.webp"
              alt="Placeholder image — replace with a portrait or a still from your work"
              width={1280}
              height={720}
              className="h-full w-full object-cover"
            />
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <p className="font-serif text-3xl leading-snug text-foreground md:text-[2.6rem]">
            Every cut is a decision about what the audience <em className="text-primary">feels next.</em>
          </p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            {intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <section aria-labelledby="disciplines" className="mt-12">
            <h2 id="disciplines" className="mono-label text-subtle-foreground">
              Work I edit
            </h2>
            <ul className="mt-4 border-b border-border">
              {categories.map((category, index) => (
                <li
                  key={category}
                  className="grid grid-cols-[3rem_1fr] items-baseline border-t border-border py-3.5"
                >
                  <span className="font-mono text-xs text-subtle-foreground">{String(index + 1).padStart(2, "0")}.</span>
                  <span className="text-foreground">{category}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center rounded-md bg-primary px-6 text-primary-foreground transition-opacity hover:opacity-90"
            >
              Get in touch →
            </Link>
            <Link
              to="/"
              className="inline-flex min-h-11 items-center rounded-md border border-border-strong px-6 text-foreground transition-colors hover:border-muted-foreground"
            >
              View work
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
