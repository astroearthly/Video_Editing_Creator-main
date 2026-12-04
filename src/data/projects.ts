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

export const categories = ["Commercial", "Brand", "Film", "Documentary", "Other"] as const;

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

const pexels = (path: string) => `https://videos.pexels.com/video-files/${path}`;

export const projects: Project[] = [
  {
    slug: "night-signal",
    title: "Night Signal",
    category: "Commercial",
    thumbnail: "/thumbnails/night-signal.webp",
    videoUrl: pexels("10380651/10380651-hd_2048_1080_25fps.mp4"),
    previewUrl: pexels("10380651/10380651-sd_640_338_25fps.mp4"),
    client: "Placeholder Motors",
    director: "Director Name",
    year: "2026",
    format: "Commercial · 0:30",
    description: [
      "Placeholder project. A launch spot built around one long night drive and the quiet moments between the city lights.",
      "Replace this text with a short summary of the brief and what the piece needed to achieve.",
    ],
    role: "Editor",
    approach: [
      "Describe how you approached the edit — the rhythm, the structure, the choices you made in the cutting room.",
    ],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "DP", name: "Cinematographer Name" },
      { role: "Editor", name: "Your Name" },
    ],
  },
  {
    slug: "braille-lights",
    title: "Braille Lights",
    category: "Film",
    thumbnail: "/thumbnails/braille-lights.webp",
    videoUrl: pexels("10140734/10140734-hd_2048_1080_25fps.mp4"),
    previewUrl: pexels("10140734/10140734-sd_640_338_25fps.mp4"),
    client: "Independent",
    director: "Director Name",
    year: "2025",
    format: "Short film · 12:40",
    description: [
      "Placeholder project. A short film told almost entirely through touch, sound and warm practical light.",
      "Replace this text with the logline and context of the film.",
    ],
    role: "Editor, sound design",
    approach: [
      "Describe how you shaped the story — pacing decisions, what you left out, and how sound carried the edit.",
    ],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Producer", name: "Producer Name" },
      { role: "Editor", name: "Your Name" },
    ],
  },
  {
    slug: "saltwater",
    title: "Saltwater",
    category: "Documentary",
    thumbnail: "/thumbnails/saltwater.webp",
    videoUrl: pexels("34693119/14704850_1920_1080_30fps.mp4"),
    previewUrl: pexels("34693119/14704847_640_360_30fps.mp4"),
    client: "Placeholder Broadcaster",
    director: "Director Name",
    year: "2025",
    format: "Documentary · 24:00",
    description: [
      "Placeholder project. A coastal documentary about the people who still work with the sea every day.",
      "Replace this text with a summary of the documentary and where it was shown.",
    ],
    role: "Editor",
    approach: [
      "Describe how you found the story in the footage — interviews, observational material and structure.",
    ],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Editor", name: "Your Name" },
    ],
  },
  {
    slug: "fuchsia",
    title: "Fuchsia",
    category: "Brand",
    thumbnail: "/thumbnails/fuchsia.webp",
    videoUrl: pexels("9167976/9167976-hd_2048_1080_25fps.mp4"),
    previewUrl: pexels("9167976/9167976-sd_640_338_25fps.mp4"),
    client: "Placeholder Studio",
    director: "Director Name",
    year: "2026",
    format: "Brand film · 1:15",
    description: [
      "Placeholder project. A tailoring brand film shot on city streets in a single colour.",
      "Replace this text with the brief and how the film was used.",
    ],
    role: "Editor, colour",
    approach: [
      "Describe your approach to rhythm, music and colour for this piece.",
    ],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Stylist", name: "Stylist Name" },
      { role: "Editor & colour", name: "Your Name" },
    ],
  },
  {
    slug: "front-row",
    title: "Front Row",
    category: "Other",
    thumbnail: "/thumbnails/front-row.webp",
    videoUrl: pexels("39204687/16681866_1920_1080_24fps.mp4"),
    previewUrl: pexels("39204687/16681860_640_360_24fps.mp4"),
    client: "Placeholder Artist",
    director: "Director Name",
    year: "2025",
    format: "Music video · 3:42",
    description: [
      "Placeholder project. A live music video cut from inside the crowd rather than from the stage.",
      "Replace this text with details about the artist and release.",
    ],
    role: "Editor",
    approach: ["Describe how you cut to the music and how you handled multicam footage."],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Editor", name: "Your Name" },
    ],
  },
  {
    slug: "torque",
    title: "Torque",
    category: "Commercial",
    thumbnail: "/thumbnails/torque.webp",
    videoUrl: pexels("4488715/4488715-hd_2048_1080_25fps.mp4"),
    previewUrl: pexels("4488715/4488715-sd_640_338_25fps.mp4"),
    client: "Placeholder Garage Co.",
    director: "Director Name",
    year: "2024",
    format: "Commercial · 0:45",
    description: [
      "Placeholder project. A workshop spot about the hours spent before a car is ready for the road.",
      "Replace this text with a short summary of the brief.",
    ],
    role: "Editor",
    approach: ["Describe your edit approach, versions delivered and any cut-downs."],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Editor", name: "Your Name" },
    ],
  },
  {
    slug: "passenger",
    title: "Passenger",
    category: "Film",
    thumbnail: "/thumbnails/passenger.webp",
    videoUrl: pexels("31405034/13398834_1610_720_24fps.mp4"),
    previewUrl: pexels("31405034/13398831_804_360_24fps.mp4"),
    client: "Independent",
    director: "Director Name",
    year: "2024",
    format: "Short film · 9:20",
    description: [
      "Placeholder project. Two strangers share the last ride of the night.",
      "Replace this text with the logline and festival or release details, if any.",
    ],
    role: "Editor",
    approach: ["Describe how you built tension and performance in the edit."],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Editor", name: "Your Name" },
    ],
  },
  {
    slug: "open-ground",
    title: "Open Ground",
    category: "Documentary",
    thumbnail: "/thumbnails/open-ground.webp",
    videoUrl: pexels("8747391/8747391-hd_2048_1080_30fps.mp4"),
    previewUrl: pexels("8747391/8747391-sd_640_338_30fps.mp4"),
    client: "Placeholder Foundation",
    director: "Director Name",
    year: "2024",
    format: "Documentary short · 8:00",
    description: [
      "Placeholder project. A landscape documentary following a valley through a single season.",
      "Replace this text with the context of the film.",
    ],
    role: "Editor",
    approach: ["Describe how you structured the material and worked with the director."],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Editor", name: "Your Name" },
    ],
  },
  {
    slug: "quiet-hours",
    title: "Quiet Hours",
    category: "Brand",
    thumbnail: "/thumbnails/quiet-hours.webp",
    videoUrl: pexels("36614550/15523603_1920_1080_60fps.mp4"),
    previewUrl: pexels("36614550/15523593_640_360_60fps.mp4"),
    client: "Placeholder Brand",
    director: "Director Name",
    year: "2025",
    format: "Brand film · 1:30",
    description: [
      "Placeholder project. A slow, intimate brand film about the moments before the day begins.",
      "Replace this text with the brief.",
    ],
    role: "Editor",
    approach: ["Describe the tone you were after and how you achieved it."],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Editor", name: "Your Name" },
    ],
  },
  {
    slug: "lane-seven",
    title: "Lane Seven",
    category: "Commercial",
    thumbnail: "/thumbnails/lane-seven.webp",
    videoUrl: pexels("28928755/12519832_1920_1080_30fps.mp4"),
    previewUrl: pexels("28928755/12519829_640_360_30fps.mp4"),
    client: "Placeholder Client",
    director: "Director Name",
    year: "2024",
    format: "Commercial · 0:20",
    description: [
      "Placeholder project. A night-time road spot cut for online pre-roll.",
      "Replace this text with a short summary of the brief.",
    ],
    role: "Editor",
    approach: ["Describe your approach to the short format and the deliverables."],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Editor", name: "Your Name" },
    ],
  },
  {
    slug: "fluorescent",
    title: "Fluorescent",
    category: "Other",
    thumbnail: "/thumbnails/fluorescent.webp",
    videoUrl: pexels("30617206/13108767_1920_1080_24fps.mp4"),
    previewUrl: pexels("30617206/13108764_640_360_24fps.mp4"),
    client: "Placeholder Artist",
    director: "Director Name",
    year: "2023",
    format: "Music video · 3:10",
    description: [
      "Placeholder project. A performance video lit only by tube lights.",
      "Replace this text with details about the release.",
    ],
    role: "Editor, colour",
    approach: ["Describe how the edit followed the track."],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Editor & colour", name: "Your Name" },
    ],
  },
  {
    slug: "forty-takes",
    title: "Forty Takes",
    category: "Documentary",
    thumbnail: "/thumbnails/forty-takes.webp",
    videoUrl: pexels("36604691/15520328_1920_1080_25fps.mp4"),
    previewUrl: pexels("36604691/15520313_640_360_25fps.mp4"),
    client: "Placeholder Production",
    director: "Director Name",
    year: "2023",
    format: "Behind the scenes · 6:30",
    description: [
      "Placeholder project. A behind-the-scenes film from a single night on set.",
      "Replace this text with a summary of the project.",
    ],
    role: "Editor",
    approach: ["Describe how you shaped hours of observational footage into a short piece."],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Editor", name: "Your Name" },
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
