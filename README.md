# Video Editor Portfolio

A minimal, cinematic portfolio for a video editor: filterable project grid on the homepage,
an "All work" index, a dedicated page per project, plus About and Contact pages.

Built with React, TanStack Start/Router, TypeScript and Tailwind CSS. Every page is
**pre-rendered to static HTML at build time**, so the site can be hosted as plain static files
on Cloudflare Pages — no server, database or paid service required.

---

## Run it locally

Requirements: [Node.js](https://nodejs.org) 20 or newer.

```sh
git clone <your-repository-url>
cd <repository-folder>
npm install
npm run dev
```

The terminal prints the local address (for example `http://localhost:5173`).

Other commands:

| Command          | What it does                                    |
| ---------------- | ----------------------------------------------- |
| `npm run build`  | Production build (static pages in `dist/client`) |
| `npm test`       | Runs the small test suite                        |
| `npm run lint`   | Lints the code                                   |

---

## Deploy to Cloudflare Pages (from GitHub)

1. Push the project to GitHub.
2. In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**, pick the repository.
3. Build settings:
   - **Framework preset:** None
   - **Build command:** `npm run build`
   - **Build output directory:** `dist/client`
   - **Environment variables:** none required. Optionally set `NODE_VERSION` = `22`.
4. Save and deploy. Every push to your main branch redeploys automatically.

Every URL (`/`, `/work`, `/work/<project>`, `/about`, `/contact`) exists as its own HTML file,
so opening a project link directly or refreshing the browser always works.
New projects added to `src/data/projects.ts` are pre-rendered automatically on the next build.

> The build also produces a server bundle in `dist/server` (for Cloudflare Workers hosting).
> Cloudflare Pages doesn't need it — only `dist/client` is deployed.

---

## Where to edit things

| What                          | File                                   |
| ----------------------------- | -------------------------------------- |
| Projects (add/edit/reorder)   | `src/data/projects.ts`                 |
| Name, tagline, email, socials | `src/data/site.ts`                     |
| Colours, fonts, spacing       | `src/styles.css`                       |
| Fonts loading                 | `src/routes/__root.tsx` (Google Fonts link) |
| Thumbnails                    | `public/thumbnails/`                   |

### Adding a project

Copy one project object in `src/data/projects.ts`, then change:

- `slug` – unique, URL-friendly id (the page will be `/work/<slug>`)
- `title`, `category` (`Commercial`, `Brand`, `Film`, `Documentary`, `Other`)
- `thumbnail` – e.g. `"/thumbnails/my-project.webp"` (16:9, ~1280×720, WebP or JPG, put the file in `public/thumbnails/`)
- `videoUrl` – a **Vimeo** or **YouTube** link (recommended), or a direct `.mp4` URL
- `previewUrl` *(optional)* – short, small, muted `.mp4` that plays on hover on desktop
- `client`, `director`, `year`, `format`, `description`, `role`, `approach`, `credits`, `externalUrl`

The homepage grid follows the order of the list.

### Videos

Videos only load when a visitor presses play on a project page. The homepage loads thumbnails only
(hover previews load just for the card being hovered on desktop).

The current projects are **fictional placeholders** using free stock footage from
[Pexels](https://www.pexels.com) linked directly from Pexels' servers. Replace them with your own work
(ideally hosted on Vimeo or YouTube) and delete the `demoNotice` line in `src/data/site.ts`.

### Contact form

The form opens the visitor's email app with the message pre-filled (a `mailto:` link), so it works
without any server or form service. If you later want messages delivered without an email app,
you can swap it for a free form service such as Formspree.

---

## Project structure

```
src/
  data/
    projects.ts        all project content + helpers
    site.ts            name, contact details, socials
  components/
    layout/            SiteHeader, MobileMenu, SiteFooter, navigation
    portfolio/         CategoryFilter, ProjectCard, PortfolioGrid, ProjectListRow
    project/           ProjectVideoPlayer, ProjectDetails, ProjectPagination
    shared/            FadeIn, PlayIcon, SocialIcons
  lib/
    video.ts           turns YouTube / Vimeo / mp4 links into a player source
    mailto.ts          builds the contact email link
  routes/
    __root.tsx         page shell (header, footer, fonts, metadata)
    index.tsx          homepage grid  →  /
    work.index.tsx     all work list  →  /work
    work.$slug.tsx     project page   →  /work/<slug>
    about.tsx          →  /about
    contact.tsx        →  /contact
public/thumbnails/     project thumbnails
vite.config.ts         lists every page to pre-render (reads projects.ts)
```
