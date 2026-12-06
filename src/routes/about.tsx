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
  "I'm a video editor with a background in 3D animation and a deep interest in documentary storytelling. Before moving into editing, I built an audience of over 200,000 followers on Instagram and TikTok with astronomy content, which taught me how to make complex subjects engaging and keep viewers watching. I edit documentary-style and commercial content, from short-form brand work to dialogue-driven pieces, with a focus on rhythm, atmosphere, and clear storytelling. I'm building my career in documentary, film, and commercial work. I'm drawn to well-told true stories of any kind, including crime, human portraits, and real-world events, but wildlife and the natural world are my strongest focus. Alongside client work, I develop personal documentary projects, with the long-term goal of directing and producing my own films.",
];

function AboutPage() {
  return (
    <div className="narrow-container pt-10 md:pt-16">
     <div className="mx-auto max-w-2xl">
        {/* <FadeIn>
          <div className="aspect-[4/5] overflow-hidden bg-surface">
            <img
              src="/thumbnails/forty-takes.webp"
              alt="Placeholder image — replace with a portrait or a still from your work"
              width={1280}
              height={720}
              className="h-full w-full object-cover"
            />
          </div>
        </FadeIn> */}

        <FadeIn delay={100}>
          <div>
            <h1 className="text-2xl font-bold uppercase tracking-[0.16em] text-foreground md:text-3xl">
              {siteConfig.name}
            </h1>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {siteConfig.role}
            </p>
          </div>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
          {intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        

      {/*<section aria-labelledby="disciplines" className="mt-12">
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
          </section> */}

      </FadeIn>
    </div>

    <FadeIn delay={150}>
      <div className="mt-20 grid grid-cols-1 items-center justify-items-center gap-12 sm:grid-cols-3 sm:gap-16">
        <img
          src="/logos/allan_five_studios_cutout.webp"
          alt="Allan Five Studios"
          className="h-20 w-auto max-w-[220px] object-contain grayscale brightness-125 contrast-125 md:h-24"
        />
        <img
          src="/logos/allegiance%20logo.webp"
          alt="Allegiance Stone Surfaces"
          className="h-24 w-auto max-w-[240px] object-contain grayscale brightness-150 contrast-125 md:h-28"
        />
        <img
          src="/logos/Parma_logo_white.webp"
          alt="Parma"
          className="h-16 w-auto max-w-[240px] object-contain grayscale brightness-125 contrast-125 md:h-20"
        />
      </div>
    </FadeIn>
  </div>
);
}
