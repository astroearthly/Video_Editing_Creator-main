import { siteConfig } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="page-container mt-24 border-t border-border py-10">
      <div className="flex flex-col gap-4 text-sm text-subtle-foreground md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {siteConfig.name}
          {siteConfig.demoNotice ? <span className="mt-1 block md:ml-3 md:mt-0 md:inline">{siteConfig.demoNotice}</span> : null}
        </p>
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          {siteConfig.contact.email}
        </a>
      </div>
    </footer>
  );
}
