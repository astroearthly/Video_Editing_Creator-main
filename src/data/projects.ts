/**
 * ALL PORTFOLIO PROJECTS LIVE IN THIS FILE.
 *
 * - Add a project: copy one object in `projects` and change its fields.
 * - Reorder: move objects up or down — the homepage grid follows this order.
 * - Remove: delete the object.
 *
 * Thumbnails: put an image in /public/thumbnails and reference it as "/thumbnails/your-file.webp"
 *   (16:9, around 1280×720, WebP or JPG).
 * videoUrl: a YouTube link, a Vimeo link, or a direct .mp4 file URL.
 * previewUrl (optional): a small, short, muted .mp4 that plays when hovering the card on desktop.
 *
 * NOTE: the current projects are fictional placeholders using free Pexels footage.
 * Keep this file free of imports so the build can read it to pre-render every project page.
 */

export const categories = ["Commercial", "Brand", "Documentary", "Other"] as const;

export type ProjectCategory = (typeof categories)[number];

export interface ProjectCredit {
  role: string;
  name: string;
}

export interface Project {
  /** Unique, URL-friendly id. The page lives at /work/<slug>. */
  slug: string;
  title: string;
  category: ProjectCategory;
  thumbnail: string;
  videoUrl: string;
  previewUrl?: string;
  client?: string;
  director?: string;
  year?: string;
  /** e.g. "Commercial · 0:60" */
  format?: string;
  /** One string per paragraph. */
  description: string[];
  /** Your role and contribution. */
  role: string;
  /** Creative approach — one string per paragraph. */
  approach: string[];
  credits?: ProjectCredit[];
  /** Optional link to the full piece hosted elsewhere. */
  externalUrl?: string;
}


export const projects: Project[] = [
  {
  slug: "project-01",
  title: "Parma Italian Roots",
  category: "Commercial",
  thumbnail: "/thumbnails/011.webp",
    videoUrl: "https://vimeo.com/1252962012?fl=ip&fe=ec",
    client: "Parma Italian Roots",
    year: "2026",
    format: "Commercial",
    description: ["A series of promotional videos highlighting the food, drinks and atmosphere of Parma Italian Roots.",],
    role: "Editor",
    approach: [],
    credits: [
      { role: "Editor", name: "Andrea Passalacqua" },
      { role: "Production", name: "Captur" },
      { role: "Videography", name: "Alec Galicia" },
      
      
    ],
  },
  {
    slug: "project-brand-1",
    title: "Allegiance",
    category: "Brand",
    thumbnail: "/thumbnails/013.webp",
    videoUrl: "https://vimeo.com/1252962016?fl=ip&fe=ec",
    client: "Allegiance",
    year: "2026",
    format: "Brand",
    description: [
      "A look behind the scenes at the work and processes of a stone surfaces company, featuring an interview with the CEO alongside visuals of the production process.",
    ],
    role: "Editor, Sound Design",
    approach: [], 
    credits: [
      { role: "Editor", name: "Andrea Passalacqua" },
      { role: "Production", name: "Captur" },
      { role: "Videography", name: "Alec Galicia" },
    ],
  },
  {
    slug: "project-commercial-1",
    title: "Parma Italian Roots",
    category: "Commercial",
    thumbnail: "/thumbnails/012.webp",
    videoUrl: "https://vimeo.com/1252962011?fl=ip&fe=ec",
    client: "Parma Italian Roots",
    year: "2026",
    format: "Commercial",
    description: [
      "A short promotional video showcasing the food, drinks and atmosphere of Parma Italian Roots, with a focus on the sounds of the restaurant.",
    ],
    role: "Editor",
    approach: [],  
    credits: [
      { role: "Editor", name: "Andrea Passalacqua" },
      { role: "Production", name: "Captur" },
      { role: "Videography", name: "Alec Galicia" },
    ],
  },
  {
    slug: "project-commercial-2",
    title: "Parma Italian Roots",
    category: "Commercial",
    thumbnail: "/thumbnails/01.webp",
    videoUrl: "https://vimeo.com/1252962013?fl=ip&fe=ec",
    client: "Parma Italian Roots" ,
    year: "2026",
    format: "Commercial",
    description: [
      "A short video featuring the barman of Parma Italian Roots, sharing the preparation process and details behind their espresso, accompanied by visuals of the drink.",
    ],
    role: "Editor",
    approach: [],
     
    credits: [
      { role: "Editor", name: "Andrea Passalacqua" },
      { role: "Production", name: "Captur" },
      { role: "Videography", name: "Alec Galicia" },
    ],
  },
  {
    slug: "project-documentary-1",
    title: "Psyche",
    category: "Documentary",
    thumbnail: "/thumbnails/015.webp",
    videoUrl: "https://vimeo.com/1140005276?fl=ip&fe=ec",
    client: "Personal Project",
    year: "2025",
    format: "Documentary",
    description: [
      "A short documentary exploring the origins of asteroid Psyche, brought to life through 3D animation, visual storytelling and sound design.",
    ],
    role: "Direction · 3D · Animation · Sound Design · Editing",
    approach: [],
    credits: [
      { role: "Direction · VFX · Animation · Sound Design · Editing", name: "Andrea Passalacqua" },
    ],
  },
  {
    slug: "project-other-1",
    title: "Fracture",
    category: "Other",
    thumbnail: "/thumbnails/017.webp",
    videoUrl: "https://vimeo.com/1164198582?fl=ip&fe=ec",
    client: "Personal Project",
    year: "2025",
    format: "Other",
    description: [
      "An experimental visual study exploring atmosphere, rhythm and abstract storytelling through carefully selected imagery, fast-paced editing and music.",
    ],
    role: "Editor, Sound Design",
    approach: [],
    credits: [
      { role: " Editing · Sound Design", name: "Andrea Passalacqua" },
    ],
  },
  {
    slug: "project-other-2",
    title: "Visual Diary",
    category: "Other",
    thumbnail: "/thumbnails/020.webp",
    videoUrl: "https://vimeo.com/1253402171?fl=ip&fe=ec",
    client: "Personal Project",
    year: "2025",
    format: "Other",
    description: [
      "Music-driven visual diary capturing everyday moments through rhythmic editing, carefully selected imagery and a focus on atmosphere and visual storytelling.",
    ],
    role: "Editor · Sound Design",
    approach: [],
    credits: [
      { role: "Editing · Sound Design", name: "Andrea Passalacqua" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function filterProjectsByCategory(
  list: Project[],
  category: ProjectCategory | "All",
): Project[] {
  return category === "All" ? list : list.filter((project) => project.category === category);
}

/** Previous and next project, wrapping around the list so navigation never dead-ends. */
export function getAdjacentProjects(slug: string): { previous: Project; next: Project } | null {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1 || projects.length < 2) return null;
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return previous && next ? { previous, next } : null;
}
