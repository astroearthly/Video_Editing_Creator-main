/**
 * Site-wide settings. Edit these values to personalise the website.
 * Everything marked PLACEHOLDER should be replaced with your real details.
 */
export const siteConfig = {
  /** PLACEHOLDER — your name as it appears in the header and page titles. */
  name: "Andrea Passalacqua",
  /** Short role shown under your name. */
  role: "Video Editor · Documentary & Commercial",
  /** One-line introduction shown at the top of the homepage. */
  tagline: "",
  /** Used for page descriptions and link previews. */
  description:
    "Portfolio of a video editor cutting commercials, brand films, short films and documentaries.",

  contact: {
    /** PLACEHOLDER */
    email: "hello@passalacqua.com",
    /** PLACEHOLDER — leave empty ("") to hide. */
    phone: "",
    /** PLACEHOLDER — leave empty ("") to hide. */
    location: "Italy, Sicily",
    /** PLACEHOLDER — leave empty ("") to hide. */
    availability: "Open for new projects",
  },

  /** PLACEHOLDER — set the URLs you use; leave a URL empty ("") to hide its icon. */
  socials: {
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    vimeo: "https://vimeo.com/",
    imdb: "",
  },

  /** Small credit line in the footer for the temporary stock footage. Remove when you add your own work. */
  demoNotice: "",
} as const;
